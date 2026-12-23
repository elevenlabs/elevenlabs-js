export type ProcedureIssueCode =
    | "missing_name"
    | "empty_steps"
    | "missing_instruction"
    | "missing_message"
    | "invalid_condition"
    | "mixed_condition_types"
    | "expression_after_ask"
    | "nested_branch"
    | "consecutive_branches"
    | "otherwise_without_when"
    | "retry_outside_failure_handler"
    | "retry_not_last"
    | "invalid_max_retries"
    | "end_call_not_last"
    | "tool_in_failure_handler"
    | "self_reference"
    | "sub_procedure_not_structured"
    | "invalid_tool"
    | "content_too_long"
    | "invalid_visibility"
    | "folder_has_content"
    | "folder_cycle"
    | "duplicate_folder_member"
    | "unknown_step"
    | "unresolved_tool"
    | "unresolved_procedure"
    | "missing_tool_failure_handler"
    | "unknown_step_type";

export interface ProcedureIssue {
    code: ProcedureIssueCode;
    severity: "error" | "warning";
    message: string;
    /** Where the problem is, in the API's form: `"steps[0].ask.instruction"`. */
    path?: string;
}

/** Thrown by a procedure's `validate()`, `build()` and `toJSON()` when it is invalid. Lists every problem found. */
export class ProcedureValidationError extends Error {
    readonly issues: ProcedureIssue[];

    constructor(name: string, issues: ProcedureIssue[]) {
        super(`Invalid procedure "${name}":\n${issues.map((issue) => `  - ${issue.message}`).join("\n")}`);
        this.name = "ProcedureValidationError";
        this.issues = issues;
    }
}

export function error(code: ProcedureIssueCode, message: string, path?: string): ProcedureIssue {
    return { code, severity: "error", message, ...(path !== undefined && { path }) };
}

export function warning(code: ProcedureIssueCode, message: string, path?: string): ProcedureIssue {
    return { code, severity: "warning", message, ...(path !== undefined && { path }) };
}
