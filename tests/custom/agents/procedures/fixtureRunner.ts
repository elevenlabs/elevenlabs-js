import * as serializers from "../../../../src/serialization/index";
import {
    Override,
    Procedure,
    ProcedureValidationError,
    Ref,
    type StepList,
} from "../../../../src/wrapper/agents/procedures";
import { SystemTool, Tool } from "../../../../src/wrapper/agents/tools";
import { Condition, type ConditionInput, Expr } from "../../../../src/wrapper/agents/workflow";

// Interprets the language-neutral fixtures in docs/agents-as-code/fixtures/procedures. See procedure-spec.md, "Fixtures".

export interface FixtureOp {
    op: string;
    args?: unknown[];
}

type RawMember = { procedure: string; kind?: string } | { folder: [string, RawMember[]?, RawOptions?] };
type RawOptions = { trigger?: string; visibility?: unknown };
type RawCondition = string | { llm: string } | { expr: unknown } | { always: true };
type RawOverride = { constant: unknown } | { variable: string } | { llm: { prompt?: string } } | { omit: true };
type RawPart = string | Record<string, string>;

export interface ProcedureFixture {
    name: string;
    description: string;
    procedure?: {
        structured?: [string, RawOptions?];
        freeForm?: [string, RawOptions?];
        folder?: [string, RawMember[]?, RawOptions?];
    };
    from?: unknown;
    /** For `from`: ids in the loaded config that stand for objects, as `{id: NAME}`. */
    load?: { tools?: Record<string, string>; procedures?: Record<string, string> };
    ops?: FixtureOp[];
    ids?: { tools?: Record<string, string>; procedures?: Record<string, string> };
    expected?: unknown;
    /** The `content` string of `build()`, when the fixture pins it. */
    expectedContent?: string;
    errors?: string[];
}

export interface FixtureResult {
    json?: string;
    content?: string;
    errors?: string[];
}

class Runner {
    private readonly _tools = new Map<string, Tool>();
    private readonly _procedures = new Map<string, Procedure>();

    tool(name: string): Tool {
        let tool = this._tools.get(name);
        if (tool === undefined) {
            tool = name === "end_call" ? SystemTool.endCall() : Tool.client(name, `The ${name} tool`);
            this._tools.set(name, tool);
        }
        return tool;
    }

    register(procedure: Procedure): void {
        this._procedures.set(procedure.name, procedure);
    }

    procedure(raw: { procedure: string; kind?: string }): Procedure {
        let procedure = this._procedures.get(raw.procedure);
        if (procedure === undefined) {
            procedure =
                raw.kind === "freeForm"
                    ? Procedure.freeForm(raw.procedure).content("Text.")
                    : raw.kind === "folder"
                      ? Procedure.folder(raw.procedure)
                      : Procedure.structured(raw.procedure).tell("Do it.");
            this._procedures.set(raw.procedure, procedure);
        }
        return procedure;
    }

    member(raw: RawMember): Procedure {
        if ("folder" in raw) {
            const [name, members, options] = raw.folder;
            const folder = Procedure.folder(
                name,
                (members ?? []).map((m) => this.member(m)),
                this.options(options),
            );
            this._procedures.set(name, folder);
            return folder;
        }
        return this.procedure(raw);
    }

    options(raw: RawOptions = {}): { trigger?: string; visibility?: Expr } {
        return {
            ...(raw.trigger !== undefined && { trigger: raw.trigger }),
            ...(raw.visibility !== undefined && { visibility: expr(raw.visibility) }),
        };
    }

    steps(raw: { steps: FixtureOp[] }): (list: StepList) => void {
        return (list) => {
            for (const op of raw.steps) {
                this.call(list, op);
            }
        };
    }

    toolOptions(raw: Record<string, unknown> | undefined): object | undefined {
        if (raw === undefined) {
            return undefined;
        }
        const options: Record<string, unknown> = { ...raw };
        if (raw.schemaOverrides !== undefined) {
            options.schemaOverrides = Object.fromEntries(
                Object.entries(raw.schemaOverrides as Record<string, RawOverride>).map(([k, v]) => [k, override(v)]),
            );
        }
        if (raw.onFailure !== undefined) {
            options.onFailure = this.steps(raw.onFailure as { steps: FixtureOp[] });
        }
        return options;
    }

    text(raw: RawPart | RawPart[]): string {
        return (Array.isArray(raw) ? raw : [raw])
            .map((part) => {
                if (typeof part === "string") return part;
                if ("toolId" in part) return Ref.toolId(part.toolId);
                if ("kb" in part) return Ref.kb(part.kb);
                if ("procedureId" in part) return Ref.procedureId(part.procedureId);
                if ("systemTool" in part) return Ref.systemTool(part.systemTool);
                return Ref.variable(part.variable);
            })
            .join("");
    }

    call(target: object, op: FixtureOp): void {
        const list = [...(op.args ?? [])];
        switch (op.op) {
            case "tool":
                list[0] = this.tool((list[0] as { tool: string }).tool);
                list[1] = this.toolOptions(list[1] as Record<string, unknown> | undefined);
                break;
            case "toolById":
                list[2] = this.toolOptions(list[2] as Record<string, unknown> | undefined);
                break;
            case "when":
                list[0] = condition(list[0] as RawCondition);
                list[1] = this.steps(list[1] as { steps: FixtureOp[] });
                break;
            case "otherwise":
                list[0] = this.steps(list[0] as { steps: FixtureOp[] });
                break;
            case "insertAt":
            case "replaceStep":
                list[1] = this.steps(list[1] as { steps: FixtureOp[] });
                break;
            case "subProcedure":
            case "procedure":
            case "add":
                list[0] = this.member(list[0] as RawMember);
                break;
            case "content":
            case "write":
                list[0] = this.text(list[0] as RawPart | RawPart[]);
                break;
            case "update": {
                const raw = list[0] as { visibility?: unknown };
                list[0] = {
                    ...raw,
                    ...(raw.visibility !== undefined && {
                        visibility: raw.visibility === null ? null : expr(raw.visibility),
                    }),
                };
                break;
            }
        }
        while (list.length > 0 && list[list.length - 1] === undefined) {
            list.pop();
        }
        const method = (target as Record<string, unknown>)[op.op];
        if (typeof method !== "function") {
            throw new Error(`Unknown fixture op "${op.op}"`);
        }
        method.apply(target, list);
    }
}

function expr(raw: unknown): Expr {
    return Expr.fromModel(serializers.AstNodeInput.parseOrThrow(raw));
}

function condition(raw: RawCondition): ConditionInput {
    if (typeof raw === "string") return raw;
    if ("llm" in raw) return Condition.llm(raw.llm);
    if ("expr" in raw) return expr(raw.expr);
    return Condition.always();
}

function override(raw: RawOverride): Override {
    if ("constant" in raw) return Override.constant(raw.constant);
    if ("variable" in raw) return Override.variable(raw.variable);
    if ("llm" in raw) return Override.llm(raw.llm);
    return Override.omit();
}

export function runFixture(fixture: ProcedureFixture): FixtureResult {
    const runner = new Runner();
    let procedure: Procedure;
    if (fixture.from !== undefined) {
        procedure = Procedure.fromJSON(fixture.from as object, {
            toolsById: Object.fromEntries(
                Object.entries(fixture.load?.tools ?? {}).map(([id, name]) => [id, runner.tool(name)]),
            ),
            proceduresById: Object.fromEntries(
                Object.entries(fixture.load?.procedures ?? {}).map(([id, name]) => [
                    id,
                    runner.member(name.startsWith("folder:") ? { folder: [name.slice(7)] } : { procedure: name }),
                ]),
            ),
        });
    } else if (fixture.procedure?.structured !== undefined) {
        const [name, options] = fixture.procedure.structured;
        procedure = Procedure.structured(name, runner.options(options));
    } else if (fixture.procedure?.freeForm !== undefined) {
        const [name, options] = fixture.procedure.freeForm;
        procedure = Procedure.freeForm(name, runner.options(options));
    } else {
        procedure = runner.member({ folder: fixture.procedure?.folder as [string, RawMember[]?, RawOptions?] });
    }
    runner.register(procedure);
    for (const op of fixture.ops ?? []) {
        runner.call(procedure, op);
    }
    const ids = { toolIds: fixture.ids?.tools, procedureIds: fixture.ids?.procedures };
    try {
        // validate() first: errors that need no ids are reported without the missing-id errors they would cause.
        procedure.validate();
        return { json: procedure.toJSONString(ids), content: procedure.build(ids).content };
    } catch (err) {
        if (err instanceof ProcedureValidationError) {
            return { errors: err.issues.map((issue) => issue.code) };
        }
        throw err;
    }
}
