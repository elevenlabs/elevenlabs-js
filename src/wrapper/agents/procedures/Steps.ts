import * as serializers from "../../../serialization/index";
import type { Tool } from "../tools/Tool";
import { type ConditionInput, toCondition } from "../workflow/Condition";
import { toolPlaceholder } from "../workflow/WorkflowGraph";
import { error, type ProcedureIssue, warning } from "./errors";
import type { Override } from "./Override";

/** A step in API format. */
export type WireStep = Record<string, unknown>;

export const SERIALIZER_OPTIONS = {
    unrecognizedObjectKeys: "strip",
    allowUnrecognizedUnionMembers: true,
    allowUnrecognizedEnumValues: true,
} as const;

/** What a step list needs to know about a procedure it references. */
export interface ProcedureRef {
    readonly name: string;
    readonly kind: string;
}

/**
 * Stands in for a procedure's id until it is known. `key` is the procedure's key in its referrer's context (`#1`,
 * `#2`...), not its name: a name can change, can contain any character, and two procedures can share one.
 */
export function procedurePlaceholder(key: string): string {
    return `<procedure:${key}>`;
}

const TOOL_PLACEHOLDER = /^<tool:([\s\S]*)>$/;
const PROCEDURE_PLACEHOLDER = /^<procedure:(#\d+)>$/;

/** The context key inside a `<tool:KEY>` placeholder, if `value` is one. */
export function toolPlaceholderName(value: unknown): string | undefined {
    return typeof value === "string" ? TOOL_PLACEHOLDER.exec(value)?.[1] : undefined;
}

/** The context key inside a `<procedure:#N>` placeholder, if `value` is one. */
export function procedurePlaceholderName(value: unknown): string | undefined {
    return typeof value === "string" ? PROCEDURE_PLACEHOLDER.exec(value)?.[1] : undefined;
}

/** State shared by a procedure and every step list created for it. @internal */
export class ProcedureContext {
    /**
     * The tools referenced, by context key. One key per object: the tool's name, or `NAME#2`, `NAME#3`... for another
     * object with a name already in use, so two tools that share a name stay two references.
     */
    readonly tools: Map<string, Tool> = new Map();
    /** The procedures referenced, by context key. One key per object, for as long as the context lives. */
    readonly procedures: Map<string, ProcedureRef> = new Map();
    /** Problems found while chaining that the steps themselves can't show. */
    readonly issues: ProcedureIssue[] = [];
    owner?: ProcedureRef;

    /** The placeholder for `tool` in this context, registering it on first use. */
    toolToken(tool: Tool): string {
        for (const [key, known] of this.tools) {
            if (known === tool) {
                return toolPlaceholder(key);
            }
        }
        let key = tool.name;
        for (let n = 2; this.tools.has(key); n++) {
            key = `${tool.name}#${n}`;
        }
        this.tools.set(key, tool);
        return toolPlaceholder(key);
    }

    /** The placeholder for `procedure` in this context, registering it on first use. */
    procedureToken(procedure: ProcedureRef): string {
        for (const [key, known] of this.procedures) {
            if (known === procedure) {
                return procedurePlaceholder(key);
            }
        }
        const key = `#${this.procedures.size + 1}`;
        this.procedures.set(key, procedure);
        return procedurePlaceholder(key);
    }
}

/** Options for {@link StepList.say}. */
export interface SayOptions {
    /** The message in other languages, by language code. */
    translations?: Record<string, string>;
}

/** Options for {@link StepList.tool} and {@link StepList.toolById}. */
export interface ToolStepOptions {
    /** How to call the tool. */
    instruction?: string;
    /** Fixed sources for tool parameters, by parameter path, such as `"request_body.status"`. */
    schemaOverrides?: Record<string, Override>;
    /** Steps to run when the call fails. Without them, a failed call ends the conversation. */
    onFailure?: (handler: StepList) => void;
}

function conditionWire(input: ConditionInput): Record<string, unknown> {
    const model = toCondition(input).toModel() as { type?: string; condition?: string; expression?: unknown };
    if (model.type === "llm") {
        return { type: "llm", condition: model.condition };
    }
    if (model.type === "expression") {
        return {
            type: "expression",
            expression: serializers.AstNodeInput.jsonOrThrow(model.expression as never, SERIALIZER_OPTIONS),
        };
    }
    return { type: model.type };
}

/**
 * An ordered list of steps: a structured procedure's own, one arm of a branch, or a failure handler. Each verb appends
 * a step and returns the list. A step used where it isn't allowed is reported by the procedure's `validate()`.
 */
export class StepList {
    /** @internal */
    readonly _steps: WireStep[] = [];
    /** @internal */
    readonly _context: ProcedureContext;
    private _open?: WireStep;

    /** @internal */
    constructor(context: ProcedureContext) {
        this._context = context;
    }

    /** Asks the user something and waits for the reply. */
    ask(instruction: string): this {
        return this._add({ type: "ask", instruction });
    }

    /** Has the agent convey something in its own words. */
    tell(instruction: string): this {
        return this._add({ type: "tell", instruction });
    }

    /** Says `message` word for word. */
    say(message: string, options: SayOptions = {}): this {
        const step: WireStep = { type: "say", message };
        if (options.translations !== undefined) {
            step.message_translations = Object.fromEntries(
                Object.entries(options.translations).map(([language, value]) => [language, { value }]),
            );
        }
        return this._add(step);
    }

    /** Calls a tool defined in code. */
    tool(tool: Tool, options: ToolStepOptions = {}): this {
        return this._toolStep(this._context.toolToken(tool), tool.name, options);
    }

    /** Calls an existing tool that isn't defined in code. */
    toolById(toolId: string, toolName: string, options: ToolStepOptions = {}): this {
        return this._toolStep(toolId, toolName, options);
    }

    /**
     * Adds an arm to a branch: `steps` run when `condition` holds. Consecutive `when` calls form one branch.
     * A string is an LLM condition and an `Expr` an expression condition.
     */
    when(condition: ConditionInput, steps: (arm: StepList) => void): this {
        const arm = { condition: conditionWire(condition), steps: this._sub(steps) };
        if (this._open !== undefined) {
            (this._open.branches as unknown[]).push(arm);
        } else {
            const step: WireStep = { type: "branch", branches: [arm] };
            this._steps.push(step);
            this._open = step;
        }
        return this;
    }

    /** The steps to run when no preceding `when` condition holds. */
    otherwise(steps: (arm: StepList) => void): this {
        if (this._open === undefined) {
            this._context.issues.push(
                error("otherwise_without_when", "otherwise() must directly follow a when(), and can be used once."),
            );
            return this;
        }
        this._open.fallback = this._sub(steps);
        this._open = undefined;
        return this;
    }

    /** Runs another structured procedure of the same agent, then continues. */
    subProcedure(procedure: ProcedureRef): this {
        return this._add({ type: "sub_procedure", procedure_id: this._context.procedureToken(procedure) });
    }

    /** Runs an existing structured procedure that isn't defined in code. */
    subProcedureById(procedureId: string): this {
        return this._add({ type: "sub_procedure", procedure_id: procedureId });
    }

    /** Ends the call. Must be the last step of its list. */
    endCall(): this {
        return this._add({ type: "system_tool", system_tool_name: "end_call" });
    }

    /** Retries the failed tool call, up to `maxRetries` times (1 to 3). Only in a failure handler, as its last step. */
    retry(maxRetries = 1): this {
        return this._add({ type: "retry", max_retries: maxRetries });
    }

    private _toolStep(toolId: string, toolName: string, options: ToolStepOptions): this {
        const step: WireStep = { type: "tool_call", tool_id: toolId, tool_name: toolName };
        if (options.instruction !== undefined) {
            step.instruction = options.instruction;
        }
        if (options.schemaOverrides !== undefined) {
            step.schema_overrides = Object.fromEntries(
                Object.entries(options.schemaOverrides).map(([path, override]) => [path, override.toJSON()]),
            );
        }
        if (options.onFailure !== undefined) {
            step.on_failure = { branches: [], fallback: this._sub(options.onFailure) };
        }
        return this._add(step);
    }

    private _add(step: WireStep): this {
        this._steps.push(step);
        this._open = undefined;
        return this;
    }

    private _sub(steps: (list: StepList) => void): WireStep[] {
        const list = new StepList(this._context);
        steps(list);
        return list._steps;
    }
}

type Where = "top" | "arm" | "failure";

function isNonEmptyString(value: unknown): boolean {
    return typeof value === "string" && value.trim().length > 0;
}

function asSteps(value: unknown): WireStep[] {
    return Array.isArray(value) ? (value as WireStep[]) : [];
}

/** Checks steps in API format, whether built by the verbs or loaded. Paths use the API's form. */
export function validateSteps(steps: WireStep[], where: Where, path: string, issues: ProcedureIssue[]): void {
    if (steps.length === 0) {
        const what =
            where === "top" ? "A structured procedure" : where === "arm" ? "A branch arm" : "A failure handler";
        issues.push(error("empty_steps", `${what} needs at least one step.`, path));
        return;
    }
    steps.forEach((step, index) => {
        const type = String(step.type);
        const at = `${path}[${index}].${type}`;
        const last = index === steps.length - 1;
        const previous = index > 0 ? steps[index - 1] : undefined;
        switch (type) {
            case "ask":
            case "tell":
                if (!isNonEmptyString(step.instruction)) {
                    issues.push(
                        error("missing_instruction", `A ${type} step needs an instruction.`, `${at}.instruction`),
                    );
                }
                break;
            case "say":
                if (!isNonEmptyString(step.message)) {
                    issues.push(error("missing_message", "A say step needs a message.", `${at}.message`));
                }
                break;
            case "tool_call": {
                if (where === "failure") {
                    issues.push(error("tool_in_failure_handler", "A failure handler can't call a tool.", at));
                }
                const handler = step.on_failure as { fallback?: unknown } | null | undefined;
                if (handler === undefined || handler === null) {
                    if (where !== "failure") {
                        issues.push(
                            warning(
                                "missing_tool_failure_handler",
                                `Tool step "${String(step.tool_name)}" has no failure handler, so a failed call ends the conversation.`,
                                at,
                            ),
                        );
                    }
                } else {
                    validateSteps(asSteps(handler.fallback), "failure", `${at}.on_failure.fallback`, issues);
                }
                break;
            }
            case "branch": {
                if (where !== "top") {
                    issues.push(
                        error("nested_branch", "A branch can't be used inside an arm or a failure handler.", at),
                    );
                }
                if (previous?.type === "branch") {
                    issues.push(
                        error(
                            "consecutive_branches",
                            "Two branch steps can't be back to back; put a step between them.",
                            at,
                        ),
                    );
                }
                const arms = Array.isArray(step.branches) ? (step.branches as Record<string, unknown>[]) : [];
                if (arms.length === 0) {
                    issues.push(error("empty_steps", "A branch needs at least one arm.", `${at}.branches`));
                }
                const types = new Set<string>();
                arms.forEach((arm, armIndex) => {
                    const conditionType = String((arm.condition as { type?: unknown } | undefined)?.type);
                    if (conditionType === "llm" || conditionType === "expression") {
                        types.add(conditionType);
                    } else {
                        issues.push(
                            error(
                                "invalid_condition",
                                "A branch condition must be an LLM condition or an expression.",
                                `${at}.branches[${armIndex}].condition`,
                            ),
                        );
                    }
                    validateSteps(asSteps(arm.steps), "arm", `${at}.branches[${armIndex}].steps`, issues);
                });
                if (types.size > 1) {
                    issues.push(
                        error(
                            "mixed_condition_types",
                            "One branch can't mix LLM and expression conditions.",
                            `${at}.branches`,
                        ),
                    );
                }
                if (types.has("expression") && previous?.type === "ask") {
                    issues.push(
                        error(
                            "expression_after_ask",
                            "An expression condition can't directly follow an ask step. Use an LLM condition to branch on a reply.",
                            at,
                        ),
                    );
                }
                if (asSteps(step.fallback).length > 0) {
                    validateSteps(asSteps(step.fallback), "arm", `${at}.fallback`, issues);
                }
                break;
            }
            case "retry":
                if (where !== "failure") {
                    issues.push(
                        error("retry_outside_failure_handler", "retry can only be used in a failure handler.", at),
                    );
                } else if (!last) {
                    issues.push(error("retry_not_last", "retry must be the last step of a failure handler.", at));
                }
                if (![1, 2, 3].includes(step.max_retries as number)) {
                    issues.push(error("invalid_max_retries", "max_retries must be 1, 2 or 3.", `${at}.max_retries`));
                }
                break;
            case "system_tool":
                if (step.system_tool_name === "end_call" && !last) {
                    issues.push(error("end_call_not_last", "end_call must be the last step of its list.", at));
                }
                break;
            case "sub_procedure":
                break;
            default:
                issues.push(
                    warning(
                        "unknown_step_type",
                        `Step type "${type}" isn't known to this SDK version. It is written back unchanged.`,
                        at,
                    ),
                );
        }
    });
}
