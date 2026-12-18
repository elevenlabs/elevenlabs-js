import * as core from '../../core';

export interface PostDialDigitsDynamicVariable {
  /** The dynamic variable name to resolve */
  value: string;
}
/**
 * zurg schema for the PostDialDigitsDynamicVariable model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const postDialDigitsDynamicVariable: core.serialization.Schema<
  any,
  PostDialDigitsDynamicVariable
> = core.serialization.object({
  value: core.serialization.string(),
});
export const postDialDigitsDynamicVariableResponse = postDialDigitsDynamicVariable;
export const postDialDigitsDynamicVariableRequest = postDialDigitsDynamicVariable;
