/**
 * Inline references for a free-form procedure's content or trigger, by id. Each returns the text the API expects, to
 * interpolate into the string. To reference a `Tool` or `Procedure` object, whose id isn't known until it's pushed,
 * use the free-form procedure's `tool()` and `procedure()` verbs.
 *
 * @example
 * Procedure.freeForm("Refunds").content(`Check the policy in ${Ref.kb("kb_refund_policy")} first.`)
 */
export const Ref = {
    /** An existing tool, by id. */
    toolId(toolId: string): string {
        return `[tool id="${toolId}"]`;
    },
    /** A knowledge base document, by id. */
    kb(documentId: string): string {
        return `[kb id="${documentId}"]`;
    },
    /** An existing procedure of the same agent, by id. */
    procedureId(procedureId: string): string {
        return `[procedure id="${procedureId}"]`;
    },
    /** A system tool, by its type, such as `"end_call"`. */
    systemTool(name: string): string {
        return `[system_tool id="${name}"]`;
    },
    /** A dynamic variable. */
    variable(name: string): string {
        return `{{${name}}}`;
    },
};
