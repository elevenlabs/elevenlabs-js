import * as core from '../../core';

export interface AllowedValues {
  /** Name of a dynamic variable that must resolve to a single permitted value, e.g. "ws_alpha", or a JSON array of permitted values, e.g. ["ws_alpha", "ws_beta"]. System variables work only if they resolve to a value or a list. */
  dynamicVariable: string;
  /** If true, the guard applies only when the dynamic variable is set; when it is missing, the LLM-provided value is accepted. If false, a missing variable rejects the call. */
  skipIfMissing?: boolean;
}
/**
 * zurg schema for the AllowedValues model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const allowedValues: core.serialization.Schema<any, AllowedValues> =
  core.serialization.object({
    dynamicVariable: core.serialization.property('dynamic_variable', core.serialization.string()),
    skipIfMissing: core.serialization.property(
      'skip_if_missing',
      core.serialization.boolean().optional(),
    ),
  });
export const allowedValuesResponse = allowedValues;
export const allowedValuesRequest = allowedValues;
