/**
 * The values the API fills into a stored tool for fields nobody set. A tool read back from the API carries them, and
 * one built in code doesn't, so they are taken out of both before the two are compared.
 *
 * Each default is tied to its field: a value is dropped only where the API is known to fill it in, so an explicit
 * `false`, `""`, `[]` or `{}` anywhere else still counts as a difference.
 *
 * The same tables are in `docs/agents-as-code/tool-spec.md`, "Comparing with the API". Keep them in step.
 */
const TOP_LEVEL_DEFAULTS: Record<string, unknown> = {
    response_timeout_secs: 20,
    disable_interruptions: false,
    interruption_mode: "allow",
    force_pre_tool_speech: false,
    pre_tool_speech: "auto",
    assignments: [],
    tool_call_sound_behavior: "auto",
    tool_error_handling_mode: "auto",
    // What is left of the default once its `null` limits are gone.
    large_result_handling: { enabled: true },
    dynamic_variables: { dynamic_variable_placeholders: {} },
    execution_mode: "immediate",
    block_concurrent_calls: false,
    follow_redirects: false,
    follow_redirects_allowed_domains: [],
    expects_response: false,
};

const API_SCHEMA_DEFAULTS: Record<string, unknown> = {
    request_headers: {},
    content_type: "application/json",
    auth_resolved_params: [],
    mtls_on_token_request: false,
};

/** For a parameter schema at any depth: a path or query parameter, a body, a property, an array's items. */
const SCHEMA_NODE_DEFAULTS: Record<string, unknown> = {
    description: "",
    dynamic_variable: "",
    allowed_values_dynamic_variable: "",
    constant_value: "",
    is_system_provided: false,
    is_omitted: false,
    required: [],
    properties: {},
};

/** A literal's value is the user's data, whatever it holds: nothing inside it is a default. */
const OPAQUE_KEY = "constant_value";

function isObject(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Drops `null`, which the API returns for any optional field that isn't set, at every level. */
function withoutNulls(value: unknown): unknown {
    if (Array.isArray(value)) {
        return value.map(withoutNulls);
    }
    if (!isObject(value)) {
        return value;
    }
    const kept: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) {
        if (item === null) {
            continue;
        }
        kept[key] = key === OPAQUE_KEY ? item : withoutNulls(item);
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

/** Takes the schema defaults out of a parameter schema and the schemas under it. */
function stripSchemaNode(node: unknown): void {
    if (!isObject(node)) {
        return;
    }
    if (isObject(node.properties)) {
        for (const property of Object.values(node.properties)) {
            stripSchemaNode(property);
        }
    }
    stripSchemaNode(node.items);
    withoutValues(node, SCHEMA_NODE_DEFAULTS);
}

/**
 * A tool config in API format without the values the API would fill in anyway: `null` at every level, and each
 * known default in the field it belongs to (top level, `api_schema`, parameter schemas). Two configs that are equal
 * after this describe the same tool. Only for comparing: the result is never sent or written to a file.
 */
export function withoutApiDefaults(config: Record<string, unknown>): Record<string, unknown> {
    const stripped = withoutNulls(structuredClone(config)) as Record<string, unknown>;
    withoutValues(stripped, TOP_LEVEL_DEFAULTS);
    // A client tool's parameters.
    stripSchemaNode(stripped.parameters);
    if (isObject(stripped.parameters) && Object.keys(stripped.parameters).length === 0) {
        delete stripped.parameters;
    }
    const schema = stripped.api_schema;
    if (isObject(schema)) {
        withoutValues(schema, API_SCHEMA_DEFAULTS);
        if (isObject(schema.path_params_schema)) {
            for (const param of Object.values(schema.path_params_schema)) {
                stripSchemaNode(param);
            }
        }
        stripSchemaNode(schema.query_params_schema);
        stripSchemaNode(schema.request_body_schema);
    }
    return stripped;
}
