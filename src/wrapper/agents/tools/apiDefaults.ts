/**
 * The values the API fills into a stored tool for fields nobody set. A tool read back from the API carries them, and
 * one built in code doesn't, so they are taken out of both before the two are compared.
 *
 * The same table is in `docs/agents-as-code/tool-spec.md`, "Comparing with the API". Keep them in step.
 */
const TOP_LEVEL_DEFAULTS: Record<string, unknown> = {
    response_timeout_secs: 20,
    execution_mode: "immediate",
    interruption_mode: "allow",
    pre_tool_speech: "auto",
    tool_call_sound_behavior: "auto",
    tool_error_handling_mode: "auto",
    // After the empty values are gone, this is all that is left of the default.
    large_result_handling: { enabled: true },
};

const API_SCHEMA_DEFAULTS: Record<string, unknown> = {
    content_type: "application/json",
};

function isObject(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Whether a value is what the API stores for "not set": `null`, `false`, `""`, `[]` or `{}`. */
function isEmpty(value: unknown): boolean {
    return (
        value === null ||
        value === undefined ||
        value === false ||
        value === "" ||
        (Array.isArray(value) && value.length === 0) ||
        (isObject(value) && Object.keys(value).length === 0)
    );
}

/** Drops empty values at every level, innermost first, so an object left with nothing goes too. */
function withoutEmpty(value: unknown): unknown {
    if (Array.isArray(value)) {
        return value.map(withoutEmpty);
    }
    if (!isObject(value)) {
        return value;
    }
    const kept: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) {
        const stripped = withoutEmpty(item);
        if (!isEmpty(stripped)) {
            kept[key] = stripped;
        }
    }
    return kept;
}

function withoutValues(target: Record<string, unknown>, defaults: Record<string, unknown>): void {
    for (const [key, value] of Object.entries(defaults)) {
        if (JSON.stringify(target[key]) === JSON.stringify(value)) {
            delete target[key];
        }
    }
}

/**
 * A tool config in API format without the values the API would fill in anyway: empty values at every level, and the
 * named defaults at the top level and in `api_schema`. Two configs that are equal after this describe the same tool.
 * Only for comparing: the result is never sent or written to a file.
 */
export function withoutApiDefaults(config: Record<string, unknown>): Record<string, unknown> {
    const stripped = withoutEmpty(structuredClone(config)) as Record<string, unknown>;
    withoutValues(stripped, TOP_LEVEL_DEFAULTS);
    if (isObject(stripped.api_schema)) {
        withoutValues(stripped.api_schema, API_SCHEMA_DEFAULTS);
    }
    return stripped;
}
