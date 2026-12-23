/** Options for {@link Override.llm}. */
export interface LlmOverrideOptions {
    /** Replaces the parameter's description for this call. */
    prompt?: string;
}

/**
 * A fixed source for one tool parameter in a structured procedure's tool step. The LLM doesn't see or choose a
 * parameter that has a `constant`, `variable` or `omit` override.
 *
 * @example
 * p.tool(cancelOrder, { schemaOverrides: { "request_body.notify_customer": Override.constant(true) } })
 */
export class Override {
    private readonly _wire: Record<string, unknown>;

    private constructor(wire: Record<string, unknown>) {
        this._wire = wire;
    }

    /** Always sends `value`. */
    static constant(value: unknown): Override {
        return new Override({ source: "constant", constant_value: value });
    }

    /** Sends the current value of the dynamic variable `name`. */
    static variable(name: string): Override {
        return new Override({ source: "dynamic_variable", dynamic_variable: name });
    }

    /** Lets the LLM choose the value, optionally with its own prompt. */
    static llm(options: LlmOverrideOptions = {}): Override {
        return new Override({ source: "llm", ...(options.prompt !== undefined && { prompt: options.prompt }) });
    }

    /** Leaves the parameter out of the call. */
    static omit(): Override {
        return new Override({ source: "omit" });
    }

    /** The override in API format. */
    toJSON(): Record<string, unknown> {
        return structuredClone(this._wire);
    }
}
