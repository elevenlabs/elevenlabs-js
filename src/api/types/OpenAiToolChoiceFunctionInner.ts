import * as core from '../../core';

export interface OpenAiToolChoiceFunctionInner {
  name: string;
}
/**
 * zurg schema for the OpenAiToolChoiceFunctionInner model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const openAiToolChoiceFunctionInner: core.serialization.Schema<
  any,
  OpenAiToolChoiceFunctionInner
> = core.serialization.object({
  name: core.serialization.string(),
});
export const openAiToolChoiceFunctionInnerResponse = openAiToolChoiceFunctionInner;
export const openAiToolChoiceFunctionInnerRequest = openAiToolChoiceFunctionInner;
