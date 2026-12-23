import type { UpdateProcedureDraftRequestModel } from "../../../api/resources/conversationalAi/resources/agents/resources/procedures/resources/drafts/client/requests/UpdateProcedureDraftRequestModel";
import * as serializers from "../../../serialization/index";
import type { Tool } from "../tools/Tool";
import { ToolValidationError } from "../tools/errors";
import type { ConditionInput } from "../workflow/Condition";
import { Expr } from "../workflow/Expr";
import { sortKeys } from "../workflow/util";
import { error, type ProcedureIssue, ProcedureValidationError } from "./errors";
import {
    ProcedureContext,
    procedurePlaceholderName,
    type SayOptions,
    SERIALIZER_OPTIONS,
    StepList,
    toolPlaceholderName,
    type ToolStepOptions,
    validateSteps,
    type WireStep,
} from "./Steps";

export type ProcedureKind = "structured" | "freeForm" | "folder" | "other";

/** Options for {@link Procedure.structured} and {@link Procedure.freeForm}. */
export interface ProcedureOptions {
    /** When the agent should start the procedure. Without one, it only runs when another procedure references it. */
    trigger?: string;
    /** The procedure is offered to the agent only while this condition on dynamic variables is true. */
    visibility?: Expr;
}

/** Options for {@link Procedure.folder}. */
export interface FolderOptions {
    /** The folder's procedures are offered to the agent only while this condition on dynamic variables is true. */
    visibility?: Expr;
}

/** Fields accepted by {@link Procedure.update}. */
export interface ProcedureUpdate {
    name?: string;
    trigger?: string;
    /** `null` clears it. */
    visibility?: Expr | null;
}

/** Options for {@link Procedure.fromJSON}. */
export interface ProcedureLoadOptions {
    /** `Tool` objects by id. A tool id found here becomes a reference to that object. */
    toolsById?: Record<string, Tool>;
    /** `Procedure` objects by id. A procedure id found here becomes a reference to that object. */
    proceduresById?: Record<string, Procedure>;
}

/** Options for {@link Procedure.validate}. */
export interface ProcedureValidateOptions {
    /** Called for each warning. Warnings never throw. */
    onWarning?: (issue: ProcedureIssue) => void;
}

/** Options for {@link Procedure.toJSON} and {@link Procedure.build}. */
export interface ProcedureBuildOptions extends ProcedureValidateOptions {
    /** Ids of the `Tool` objects the procedure references, by tool name. */
    toolIds?: Record<string, string>;
    /** Ids of the `Procedure` objects the procedure references (and of its folder), by procedure name. */
    procedureIds?: Record<string, string>;
}

const TYPE_BY_KIND = { structured: "deterministic", freeForm: "free_form", folder: "folder" } as const;
const MODELED_KEYS = new Set(["name", "type", "trigger", "content", "steps", "visibility", "folder_parent_id"]);
const MAX_NAME_LENGTH = 200;
const MAX_CONTENT_LENGTH = 50_000;
const INLINE_PLACEHOLDER = /\[(tool|procedure) id="<\1:([^"]*)>"\]/g;
const INLINE_ID = /\[(tool|procedure) id="([^"]*)"\]/g;

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function usesLlm(node: unknown): boolean {
    if (Array.isArray(node)) {
        return node.some(usesLlm);
    }
    if (isRecord(node)) {
        return node.type === "llm" || Object.values(node).some(usesLlm);
    }
    return false;
}

/** An override's constant is the user's data, whatever it looks like: nothing inside it is a step. */
const OPAQUE_KEY = "constant_value";

/** Rewrites every `tool_id` and `procedure_id` in a tree of steps. */
function mapIds(value: unknown, tool: (id: string) => string, procedure: (id: string) => string): unknown {
    if (Array.isArray(value)) {
        return value.map((item) => mapIds(item, tool, procedure));
    }
    if (!isRecord(value)) {
        return value;
    }
    return Object.fromEntries(
        Object.entries(value).map(([key, item]) => {
            if (key === "tool_id" && typeof item === "string" && value.type === "tool_call") {
                return [key, tool(item)];
            }
            if (key === "procedure_id" && typeof item === "string" && value.type === "sub_procedure") {
                return [key, procedure(item)];
            }
            return [key, key === OPAQUE_KEY ? item : mapIds(item, tool, procedure)];
        }),
    );
}

/**
 * A procedure of an agent: a structured one made of steps, a free-form one written as markdown, or a folder of
 * procedures. A procedure holds no client and no id; `agents.push()` creates it and keeps its id in the project.
 *
 * @example
 * const cancel = Procedure.structured("Cancel order", { trigger: "When the user asks to cancel an order" })
 *     .ask("Ask the user for their order ID.")
 *     .tool(getOrder, { onFailure: (h) => h.tell("Apologize and say you will try once more.").retry(1) })
 *     .when("The order has shipped", (arm) => arm.tell("Explain that shipped orders must be returned first."))
 *     .otherwise((arm) => arm.tool(cancelOrder))
 *     .endCall();
 */
export abstract class Procedure {
    abstract readonly kind: ProcedureKind;
    /** @internal */
    readonly _context: ProcedureContext = new ProcedureContext();
    /** @internal */
    _folder?: FolderProcedure;
    /** @internal A loaded `folder_parent_id` that didn't match a known folder. */
    _folderId?: string;
    /** @internal Loaded fields the builder doesn't model, written back unchanged. */
    _extra: Record<string, unknown> = {};
    private _name: string;
    private _trigger: string;
    private _visibility?: unknown;
    private _visibilityInvalid = false;

    /** @internal */
    protected constructor(name: string, options: ProcedureOptions = {}) {
        this._name = name;
        this._trigger = options.trigger ?? "";
        this._context.owner = this;
        this._setVisibility(options.visibility);
    }

    /** A structured procedure: steps that run in order, exactly as written. */
    static structured(name: string, options: ProcedureOptions = {}): StructuredProcedure {
        return new StructuredProcedure(name, options);
    }

    /** A free-form procedure: markdown the agent reads and applies with judgement. */
    static freeForm(name: string, options: ProcedureOptions = {}): FreeFormProcedure {
        return new FreeFormProcedure(name, options);
    }

    /** A folder holding the given procedures and folders. */
    static folder(name: string, procedures: Procedure[] = [], options: FolderOptions = {}): FolderProcedure {
        const folder = new FolderProcedure(name, options);
        for (const procedure of procedures) {
            folder.add(procedure);
        }
        return folder;
    }

    /**
     * Loads a procedure config (the shape of `toJSON()`), or a get-procedure or get-draft response. Ids found in
     * `toolsById` and `proceduresById` become references to those objects; other ids stay as they are.
     */
    static fromJSON(json: string | object, options: ProcedureLoadOptions = {}): Procedure {
        const parsed: unknown = typeof json === "string" ? JSON.parse(json) : json;
        if (!isRecord(parsed)) {
            throw new Error("A procedure config must be a JSON object.");
        }
        // What the client's get() and drafts.get() return is an SDK model, with camelCase keys: bring it to API JSON.
        const raw: Record<string, unknown> =
            typeof parsed.procedureId === "string" && !("procedure_id" in parsed)
                ? (serializers.ProcedureAtVersionResponseModel.jsonOrThrow(
                      parsed as never,
                      SERIALIZER_OPTIONS,
                  ) as unknown as Record<string, unknown>)
                : parsed;
        const name = typeof raw.name === "string" ? raw.name : "";
        const base: ProcedureOptions = { trigger: typeof raw.trigger === "string" ? raw.trigger : undefined };
        const type = raw.type ?? ("steps" in raw ? "deterministic" : "free_form");
        let procedure: Procedure;
        if (type === "deterministic") {
            const structured = new StructuredProcedure(name, base);
            structured._load(raw, options);
            procedure = structured;
        } else if (type === "free_form") {
            const freeForm = new FreeFormProcedure(name, base);
            freeForm._load(typeof raw.content === "string" ? raw.content : "", options);
            procedure = freeForm;
        } else if (type === "folder") {
            procedure = new FolderProcedure(name);
        } else {
            procedure = new OtherProcedure(name, base, raw);
        }
        if (procedure._trigger !== "") {
            procedure._trigger = procedure._loadText(procedure._trigger, options);
        }
        if (raw.visibility !== undefined && raw.visibility !== null) {
            procedure._visibility = structuredClone(raw.visibility);
        }
        if (typeof raw.folder_parent_id === "string") {
            const folder = options.proceduresById?.[raw.folder_parent_id];
            if (folder instanceof FolderProcedure) {
                folder.add(procedure);
            } else {
                procedure._folderId = raw.folder_parent_id;
            }
        }
        // An API response's other fields (ids, draft state) aren't part of a config; a config's unknown fields are kept.
        if (!("procedure_id" in raw) && !(procedure instanceof OtherProcedure)) {
            for (const [key, value] of Object.entries(raw)) {
                if (!MODELED_KEYS.has(key)) {
                    procedure._extra[key] = structuredClone(value);
                }
            }
        }
        return procedure;
    }

    get name(): string {
        return this._name;
    }

    /** When the agent should start the procedure. Empty for a sub-procedure. */
    get trigger(): string {
        return this._trigger;
    }

    /** The condition under which the procedure is offered to the agent, if any. */
    get visibility(): Expr | undefined {
        const expression = isRecord(this._visibility) ? this._visibility.expression : undefined;
        if (expression === undefined || expression === null) {
            return undefined;
        }
        return Expr.fromModel(serializers.AstNodeInput.parseOrThrow(expression, SERIALIZER_OPTIONS));
    }

    /** Sets the name, trigger or visibility. The type can't change. */
    update(update: ProcedureUpdate): this {
        if (update.name !== undefined) {
            this._name = update.name;
        }
        if (update.trigger !== undefined) {
            this._trigger = update.trigger;
        }
        if (update.visibility !== undefined) {
            this._setVisibility(update.visibility ?? undefined);
        }
        return this;
    }

    asStructured(): StructuredProcedure | undefined {
        return this instanceof StructuredProcedure ? this : undefined;
    }

    asFreeForm(): FreeFormProcedure | undefined {
        return this instanceof FreeFormProcedure ? this : undefined;
    }

    asFolder(): FolderProcedure | undefined {
        return this instanceof FolderProcedure ? this : undefined;
    }

    /** The `Tool` objects the procedure references, each once, in first-use order. */
    tools(): Tool[] {
        const keys = [...new Set(this._references().tools)];
        return keys.map((key) => this._context.tools.get(key)).filter((tool): tool is Tool => tool !== undefined);
    }

    /** The `Procedure` objects the procedure references, each once, in first-use order. */
    procedures(): Procedure[] {
        const names = [...new Set(this._references().procedures)];
        return names
            .map((name) => this._context.procedures.get(name) as Procedure | undefined)
            .filter((procedure): procedure is Procedure => procedure !== undefined);
    }

    /**
     * Runs every check that needs no ids.
     *
     * @throws {ProcedureValidationError} listing every problem, if the procedure is invalid
     */
    validate(options: ProcedureValidateOptions = {}): void {
        this._report(this._issues(), options);
    }

    /**
     * The procedure config in API format (snake_case keys, sorted at every level): the shape of a
     * `procedure_configs/*.json` file. Validates like `build()`.
     *
     * @throws {ProcedureValidationError} listing every problem, including a referenced object with no id
     */
    toJSON(options: ProcedureBuildOptions = {}): Record<string, unknown> {
        // JSON.stringify() passes a key here, not options.
        const ids: ProcedureBuildOptions = isRecord(options) ? (options as ProcedureBuildOptions) : {};
        const issues = this._issues();
        const config: Record<string, unknown> = { ...this._extra, ...this._body(ids, issues), name: this._name };
        if (this.kind !== "folder") {
            config.trigger = this._resolveText(this._trigger, ids, issues);
        }
        if (this._visibility !== undefined) {
            config.visibility = this._visibility;
        }
        if (this._folder !== undefined) {
            const id = ids.procedureIds?.[this._folder.name];
            if (id === undefined) {
                issues.push(error("unresolved_procedure", `No id was given for folder "${this._folder.name}".`));
            }
            config.folder_parent_id = id;
        } else if (this._folderId !== undefined) {
            config.folder_parent_id = this._folderId;
        }
        this._report(issues, ids);
        return sortKeys(config) as Record<string, unknown>;
    }

    /** `toJSON()` as a string with 2-space indentation and a trailing newline: the canonical file format. */
    toJSONString(options: ProcedureBuildOptions = {}): string {
        return `${JSON.stringify(this.toJSON(options), null, 2)}\n`;
    }

    /**
     * Validates the procedure and returns it in the shape the update-draft call accepts, with `content` as a string.
     *
     * @throws {ProcedureValidationError} listing every problem, including a referenced object with no id
     */
    build(options: ProcedureBuildOptions = {}): UpdateProcedureDraftRequestModel {
        const issues = this._issues();
        const content = this._content(options, issues);
        if (content.length > MAX_CONTENT_LENGTH) {
            issues.push(error("content_too_long", `The content is over ${MAX_CONTENT_LENGTH} characters.`));
        }
        const request: UpdateProcedureDraftRequestModel = { name: this._name, content, type: this._type() };
        if (this.kind !== "folder") {
            request.trigger = this._resolveText(this._trigger, options, issues);
        }
        this._report(issues, options);
        return request;
    }

    /** @internal The API's `type` value. */
    _wireType(): string {
        return String(this._type());
    }

    /**
     * @internal Binds procedure ids left as loaded to procedures loaded after this one. Procedures reference each
     * other, so a project or `agents.pull()` loads them all first and links them second.
     */
    _link(proceduresById: Record<string, Procedure>): void {
        this._trigger = this._loadText(this._trigger, { proceduresById });
        const folder = this._folderId === undefined ? undefined : proceduresById[this._folderId];
        if (folder instanceof FolderProcedure) {
            folder.add(this);
            this._folderId = undefined;
        }
        this._linkBody(proceduresById);
    }

    /** @internal The kind-specific part of `_link()`. */
    protected _linkBody(_proceduresById: Record<string, Procedure>): void {}

    /** @internal Names of the objects referenced, in order of use. */
    protected abstract _references(): { tools: string[]; procedures: string[] };

    /** @internal The kind-specific part of the config. */
    protected abstract _body(ids: ProcedureBuildOptions, issues: ProcedureIssue[]): Record<string, unknown>;

    /** @internal The draft's `content`. */
    protected abstract _content(ids: ProcedureBuildOptions, issues: ProcedureIssue[]): string;

    /** @internal */
    protected _type(): UpdateProcedureDraftRequestModel["type"] {
        return TYPE_BY_KIND[this.kind as keyof typeof TYPE_BY_KIND];
    }

    /** @internal */
    protected _issues(): ProcedureIssue[] {
        const issues = [...this._context.issues];
        if (this._name.trim() === "" || this._name.length > MAX_NAME_LENGTH) {
            issues.push(error("missing_name", `A procedure needs a name of at most ${MAX_NAME_LENGTH} characters.`));
        }
        if (this._visibilityInvalid || usesLlm(this._visibility)) {
            issues.push(
                error("invalid_visibility", "visibility must be an Expr over dynamic variables, without Expr.llm()."),
            );
        }
        // Checked against what is referenced now, so removing the offending content clears the problem.
        for (const procedure of this.procedures()) {
            if (procedure.kind === "folder") {
                issues.push(
                    error(
                        "folder_has_content",
                        `"${procedure.name}" is a folder, which can't be referenced or run as a procedure.`,
                    ),
                );
            }
        }
        for (const tool of this.tools()) {
            try {
                tool.buildConfig();
            } catch (err) {
                if (!(err instanceof ToolValidationError)) {
                    throw err;
                }
                issues.push(error("invalid_tool", `Tool "${tool.name}" is invalid: ${err.message}`));
            }
        }
        return issues;
    }

    /** @internal Swaps `[tool id="<tool:NAME>"]` and `[procedure id="<procedure:NAME>"]` for ids. */
    protected _resolveText(text: string, ids: ProcedureBuildOptions, issues: ProcedureIssue[]): string {
        return text.replace(INLINE_PLACEHOLDER, (match, kind: string, name: string) => {
            const id = this._idOf(kind as "tool" | "procedure", name, ids);
            if (id === undefined) {
                issues.push(
                    error(
                        kind === "tool" ? "unresolved_tool" : "unresolved_procedure",
                        `No id was given for ${kind} "${this._nameOf(kind as "tool" | "procedure", name)}".`,
                    ),
                );
                return match;
            }
            return `[${kind} id="${id}"]`;
        });
    }

    /**
     * @internal The id for a placeholder. A placeholder carries the name the object had when it was referenced; the
     * id is looked up under the name it has now, so renaming a referenced procedure doesn't break the reference.
     */
    protected _idOf(kind: "tool" | "procedure", name: string, ids: ProcedureBuildOptions): string | undefined {
        return kind === "tool"
            ? ids.toolIds?.[this._context.tools.get(name)?.name ?? name]
            : ids.procedureIds?.[(this._context.procedures.get(name) as Procedure | undefined)?.name ?? name];
    }

    /** @internal The current name of the object a placeholder stands for, for messages. */
    protected _nameOf(kind: "tool" | "procedure", key: string): string {
        return (kind === "tool" ? this._context.tools.get(key)?.name : this._context.procedures.get(key)?.name) ?? key;
    }

    /** @internal Swaps inline ids of known objects for placeholders. */
    protected _loadText(text: string, options: ProcedureLoadOptions): string {
        return text.replace(INLINE_ID, (match, kind: string, id: string) => {
            if (kind === "tool") {
                const tool = options.toolsById?.[id];
                if (tool === undefined) {
                    return match;
                }
                return `[tool id="${this._context.toolToken(tool)}"]`;
            }
            const procedure = options.proceduresById?.[id];
            if (procedure === undefined) {
                return match;
            }
            return `[procedure id="${this._context.procedureToken(procedure)}"]`;
        });
    }

    /** @internal Names referenced inline in `text`. */
    protected _textReferences(text: string): { tools: string[]; procedures: string[] } {
        const found = { tools: [] as string[], procedures: [] as string[] };
        for (const match of text.matchAll(INLINE_PLACEHOLDER)) {
            (match[1] === "tool" ? found.tools : found.procedures).push(match[2]);
        }
        return found;
    }

    private _setVisibility(visibility: Expr | undefined): void {
        this._visibilityInvalid = visibility !== undefined && !(visibility instanceof Expr);
        this._visibility =
            visibility instanceof Expr
                ? { expression: serializers.AstNodeInput.jsonOrThrow(visibility.toModel(), SERIALIZER_OPTIONS) }
                : undefined;
    }

    private _report(issues: ProcedureIssue[], options: ProcedureValidateOptions): void {
        const errors = issues.filter((issue) => issue.severity === "error");
        if (errors.length > 0) {
            throw new ProcedureValidationError(this._name, errors);
        }
        for (const issue of issues) {
            options.onWarning?.(issue);
        }
    }
}

/** A structured procedure. Each verb appends a step and returns the procedure. */
export class StructuredProcedure extends Procedure {
    readonly kind = "structured";
    private _list = new StepList(this._context);

    /** @internal */
    constructor(name: string, options: ProcedureOptions = {}) {
        super(name, options);
    }

    /** The top-level steps in API format, for reading. References to objects appear as placeholders. */
    get steps(): WireStep[] {
        return structuredClone(this._list._steps);
    }

    /** Asks the user something and waits for the reply. */
    ask(instruction: string): this {
        this._list.ask(instruction);
        return this;
    }

    /** Has the agent convey something in its own words. */
    tell(instruction: string): this {
        this._list.tell(instruction);
        return this;
    }

    /** Says `message` word for word. */
    say(message: string, options: SayOptions = {}): this {
        this._list.say(message, options);
        return this;
    }

    /** Calls a tool defined in code. */
    tool(tool: Tool, options: ToolStepOptions = {}): this {
        this._list.tool(tool, options);
        return this;
    }

    /** Calls an existing tool that isn't defined in code. */
    toolById(toolId: string, toolName: string, options: ToolStepOptions = {}): this {
        this._list.toolById(toolId, toolName, options);
        return this;
    }

    /**
     * Adds an arm to a branch: `steps` run when `condition` holds. Consecutive `when` calls form one branch.
     * A string is an LLM condition and an `Expr` an expression condition.
     */
    when(condition: ConditionInput, steps: (arm: StepList) => void): this {
        this._list.when(condition, steps);
        return this;
    }

    /** The steps to run when no preceding `when` condition holds. */
    otherwise(steps: (arm: StepList) => void): this {
        this._list.otherwise(steps);
        return this;
    }

    /** Runs another structured procedure of the same agent, then continues. */
    subProcedure(procedure: Procedure): this {
        this._list.subProcedure(procedure);
        return this;
    }

    /** Runs an existing structured procedure that isn't defined in code. */
    subProcedureById(procedureId: string): this {
        this._list.subProcedureById(procedureId);
        return this;
    }

    /** Ends the call. Must be the last step. */
    endCall(): this {
        this._list.endCall();
        return this;
    }

    /** Only valid in a failure handler; here it is reported by `validate()`. */
    retry(maxRetries = 1): this {
        this._list.retry(maxRetries);
        return this;
    }

    /** Removes the top-level step at `index`. */
    removeStep(index: number): this {
        if (this._inRange(index, this._list._steps.length - 1)) {
            this._list._steps.splice(index, 1);
            this._reopen();
        }
        return this;
    }

    /** Inserts the steps `steps` adds, at `index`. */
    insertAt(index: number, steps: (list: StepList) => void): this {
        if (this._inRange(index, this._list._steps.length)) {
            const list = new StepList(this._context);
            steps(list);
            this._list._steps.splice(index, 0, ...list._steps);
            this._reopen();
        }
        return this;
    }

    /** Replaces the top-level step at `index` with the steps `steps` adds. */
    replaceStep(index: number, steps: (list: StepList) => void): this {
        if (this._inRange(index, this._list._steps.length - 1)) {
            this._list._steps.splice(index, 1);
            this.insertAt(index, steps);
        }
        return this;
    }

    /** @internal */
    _load(raw: Record<string, unknown>, options: ProcedureLoadOptions): void {
        let steps: unknown = raw.steps;
        if (steps === undefined && typeof raw.content === "string" && raw.content.trim() !== "") {
            const content: unknown = JSON.parse(raw.content);
            steps = isRecord(content) ? content.steps : undefined;
        }
        const loaded = mapIds(
            Array.isArray(steps) ? structuredClone(steps) : [],
            (id) => {
                const tool = options.toolsById?.[id];
                if (tool === undefined) {
                    return id;
                }
                return this._context.toolToken(tool);
            },
            (id) => {
                const procedure = options.proceduresById?.[id];
                if (procedure === undefined) {
                    return id;
                }
                return this._context.procedureToken(procedure);
            },
        ) as WireStep[];
        this._list._steps.push(...loaded);
    }

    protected _linkBody(proceduresById: Record<string, Procedure>): void {
        const linked = mapIds(
            this._list._steps,
            (id) => id,
            (id) => {
                const procedure = proceduresById[id];
                if (procedure === undefined) {
                    return id;
                }
                return this._context.procedureToken(procedure);
            },
        ) as WireStep[];
        this._list._steps.splice(0, this._list._steps.length, ...linked);
    }

    protected _references(): { tools: string[]; procedures: string[] } {
        const found = this._textReferences(this.trigger);
        const steps = this._stepReferences();
        found.tools.push(...steps.tools);
        found.procedures.push(...steps.procedures);
        return found;
    }

    /** The context keys of the objects the steps reference, in order of use. */
    private _stepReferences(): { tools: string[]; procedures: string[] } {
        const found = { tools: [] as string[], procedures: [] as string[] };
        mapIds(
            this._list._steps,
            (id) => {
                const name = toolPlaceholderName(id);
                if (name !== undefined) {
                    found.tools.push(name);
                }
                return id;
            },
            (id) => {
                const name = procedurePlaceholderName(id);
                if (name !== undefined) {
                    found.procedures.push(name);
                }
                return id;
            },
        );
        return found;
    }

    protected _issues(): ProcedureIssue[] {
        const issues = super._issues();
        const used = this._stepReferences();
        for (const name of new Set(used.tools)) {
            const tool = this._context.tools.get(name);
            if (tool?.asSystem() !== undefined) {
                issues.push(
                    error(
                        "invalid_tool",
                        `"${tool.name}" is a system tool, which a tool step can't call. Use endCall().`,
                    ),
                );
            }
        }
        for (const key of new Set(used.procedures)) {
            const procedure = this._context.procedures.get(key);
            if (procedure === this) {
                issues.push(error("self_reference", `Procedure "${this.name}" can't call itself.`));
            } else if (procedure !== undefined && procedure.kind !== "structured" && procedure.kind !== "folder") {
                issues.push(
                    error(
                        "sub_procedure_not_structured",
                        `Sub-procedure "${procedure.name}" must be a structured procedure.`,
                    ),
                );
            }
        }
        validateSteps(this._list._steps, "top", "steps", issues);
        if (JSON.stringify({ steps: this._list._steps }).length > MAX_CONTENT_LENGTH) {
            issues.push(error("content_too_long", `The content is over ${MAX_CONTENT_LENGTH} characters.`));
        }
        return issues;
    }

    protected _body(ids: ProcedureBuildOptions, issues: ProcedureIssue[]): Record<string, unknown> {
        return { type: "deterministic", steps: this._resolved(ids, issues) };
    }

    protected _content(ids: ProcedureBuildOptions, issues: ProcedureIssue[]): string {
        return JSON.stringify(sortKeys({ steps: this._resolved(ids, issues) }));
    }

    private _resolved(ids: ProcedureBuildOptions, issues: ProcedureIssue[]): unknown {
        const missing = new Set<string>();
        const resolve = (kind: "tool" | "procedure", name: string | undefined, id: string): string => {
            if (name === undefined) {
                return id;
            }
            const resolved = this._idOf(kind, name, ids);
            if (resolved === undefined && !missing.has(`${kind}:${name}`)) {
                missing.add(`${kind}:${name}`);
                issues.push(
                    error(
                        kind === "tool" ? "unresolved_tool" : "unresolved_procedure",
                        `No id was given for ${kind} "${this._nameOf(kind as "tool" | "procedure", name)}".`,
                    ),
                );
            }
            return resolved ?? id;
        };
        return mapIds(
            this._list._steps,
            (id) => resolve("tool", toolPlaceholderName(id), id),
            (id) => resolve("procedure", procedurePlaceholderName(id), id),
        );
    }

    private _inRange(index: number, max: number): boolean {
        if (Number.isInteger(index) && index >= 0 && index <= max) {
            return true;
        }
        this._context.issues.push(error("unknown_step", `There is no step at index ${index}.`, `steps[${index}]`));
        return false;
    }

    // After an edit, a following when() starts a new branch instead of adding to one that may have moved.
    private _reopen(): void {
        const list = new StepList(this._context);
        list._steps.push(...this._list._steps);
        this._list = list;
    }
}

/** A free-form procedure. Write the body with `content()`, or piece by piece with `write()`, `tool()` and `procedure()`. */
export class FreeFormProcedure extends Procedure {
    readonly kind = "freeForm";
    private _text = "";

    /** @internal */
    constructor(name: string, options: ProcedureOptions = {}) {
        super(name, options);
    }

    /** The markdown body. References to objects appear as placeholders. */
    get text(): string {
        return this._text;
    }

    /** Sets the markdown body, replacing what was there. */
    content(text: string): this {
        this._text = text;
        return this;
    }

    /** Appends text to the body. */
    write(text: string): this {
        this._text += text;
        return this;
    }

    /** Appends a reference to a tool defined in code. */
    tool(tool: Tool): this {
        this._text += `[tool id="${this._context.toolToken(tool)}"]`;
        return this;
    }

    /** Appends a reference to another procedure defined in code. */
    procedure(procedure: Procedure): this {
        this._text += `[procedure id="${this._context.procedureToken(procedure)}"]`;
        return this;
    }

    /** @internal */
    _load(content: string, options: ProcedureLoadOptions): void {
        this._text = this._loadText(content, options);
    }

    protected _linkBody(proceduresById: Record<string, Procedure>): void {
        this._text = this._loadText(this._text, { proceduresById });
    }

    protected _references(): { tools: string[]; procedures: string[] } {
        return this._textReferences(`${this.trigger}\n${this._text}`);
    }

    protected _issues(): ProcedureIssue[] {
        const issues = super._issues();
        if (this._text.length > MAX_CONTENT_LENGTH) {
            issues.push(error("content_too_long", `The content is over ${MAX_CONTENT_LENGTH} characters.`));
        }
        return issues;
    }

    protected _body(ids: ProcedureBuildOptions, issues: ProcedureIssue[]): Record<string, unknown> {
        return { type: "free_form", content: this._content(ids, issues) };
    }

    protected _content(ids: ProcedureBuildOptions, issues: ProcedureIssue[]): string {
        return this._resolveText(this._text, ids, issues);
    }
}

/** A folder of procedures. It has no trigger and no content. */
export class FolderProcedure extends Procedure {
    readonly kind = "folder";
    private readonly _members: Procedure[] = [];

    /** @internal */
    constructor(name: string, options: FolderOptions = {}) {
        super(name, options);
    }

    /** The folder's direct members, in order. */
    get members(): Procedure[] {
        return [...this._members];
    }

    /** Appends a procedure or folder. Membership is set when a procedure is created; the API can't move it later. */
    add(procedure: Procedure): this {
        if (!this._members.includes(procedure)) {
            this._members.push(procedure);
            procedure._folder = this;
        }
        return this;
    }

    protected _references(): { tools: string[]; procedures: string[] } {
        return { tools: [], procedures: [] };
    }

    protected _issues(): ProcedureIssue[] {
        const issues = super._issues();
        if (this.trigger !== "") {
            issues.push(error("folder_has_content", "A folder can't have a trigger."));
        }
        if (this._contains(this, new Set())) {
            issues.push(error("folder_cycle", `Folder "${this.name}" contains itself.`));
        }
        return issues;
    }

    protected _body(): Record<string, unknown> {
        return { type: "folder" };
    }

    protected _content(): string {
        return "";
    }

    private _contains(target: FolderProcedure, seen: Set<FolderProcedure>): boolean {
        if (seen.has(this)) {
            return false;
        }
        seen.add(this);
        return this._members.some(
            (member) => member === target || (member instanceof FolderProcedure && member._contains(target, seen)),
        );
    }
}

/** A loaded procedure of a type this SDK version has no constructor for. It is written back unchanged. */
export class OtherProcedure extends Procedure {
    readonly kind = "other";
    private readonly _raw: Record<string, unknown>;

    /** @internal */
    constructor(name: string, options: ProcedureOptions, raw: Record<string, unknown>) {
        super(name, options);
        this._raw = structuredClone(raw);
    }

    protected _references(): { tools: string[]; procedures: string[] } {
        return { tools: [], procedures: [] };
    }

    protected _body(): Record<string, unknown> {
        const {
            name: _name,
            trigger: _trigger,
            visibility: _visibility,
            folder_parent_id: _folder,
            ...rest
        } = this._raw;
        return rest;
    }

    protected _content(): string {
        if (typeof this._raw.content === "string") {
            return this._raw.content;
        }
        return this._raw.steps === undefined ? "" : JSON.stringify(sortKeys({ steps: this._raw.steps }));
    }

    protected _type(): UpdateProcedureDraftRequestModel["type"] {
        return this._raw.type as UpdateProcedureDraftRequestModel["type"];
    }
}
