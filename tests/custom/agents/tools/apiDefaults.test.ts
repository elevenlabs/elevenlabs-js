import { describe, expect, it } from "@jest/globals";
import { withoutApiDefaults } from "../../../../src/wrapper/agents/tools/apiDefaults";

describe("withoutApiDefaults", () => {
    it("drops each default only in the field the API fills it into", () => {
        expect(
            withoutApiDefaults({
                type: "webhook",
                name: "get_order",
                response_timeout_secs: 20,
                disable_interruptions: false,
                assignments: [],
                large_result_handling: { enabled: true, max_text_result_length: null },
                dynamic_variables: { dynamic_variable_placeholders: {} },
                api_schema: {
                    url: "https://api.example.com",
                    request_headers: {},
                    content_type: "application/json",
                    auth_resolved_params: [],
                    mtls_auth_connection: null,
                    path_params_schema: {
                        order_id: { type: "string", description: "", constant_value: "", is_omitted: false },
                    },
                    request_body_schema: {
                        type: "object",
                        required: [],
                        properties: {
                            items: { type: "array", description: "", items: { type: "string", dynamic_variable: "" } },
                        },
                    },
                },
            }),
        ).toEqual({
            type: "webhook",
            name: "get_order",
            api_schema: {
                url: "https://api.example.com",
                path_params_schema: { order_id: { type: "string" } },
                request_body_schema: {
                    type: "object",
                    properties: { items: { type: "array", items: { type: "string" } } },
                },
            },
        });
    });

    it("keeps a setting that differs from the default, and empty values that aren't defaults", () => {
        const config = {
            type: "webhook",
            name: "get_order",
            large_result_handling: { enabled: false },
            follow_redirects: true,
            api_schema: {
                url: "https://api.example.com",
                request_headers: { "X-Empty": "", "X-Flag": false },
                request_body_schema: {
                    type: "object",
                    properties: {
                        // A literal's value is data: nothing inside it is a default.
                        flags: { type: "object", constant_value: { verbose: false, tags: [], note: "", limit: null } },
                        enabled: { type: "boolean", constant_value: false },
                    },
                },
            },
        };
        expect(withoutApiDefaults(config)).toEqual(config);
    });
});
