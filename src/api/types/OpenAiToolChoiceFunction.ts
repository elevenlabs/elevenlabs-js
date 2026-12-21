import * as core from '../../core';
import {
  OpenAiToolChoiceFunctionType,
  openAiToolChoiceFunctionType,
} from './OpenAiToolChoiceFunctionType';
import {
  OpenAiToolChoiceFunctionInner,
  openAiToolChoiceFunctionInner,
} from './OpenAiToolChoiceFunctionInner';

export interface OpenAiToolChoiceFunction {
  type?: OpenAiToolChoiceFunctionType;
  function: OpenAiToolChoiceFunctionInner;
}
/**
 * zurg schema for the OpenAiToolChoiceFunction model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const openAiToolChoiceFunction: core.serialization.Schema<any, OpenAiToolChoiceFunction> =
  core.serialization.object({
    type: core.serialization.lazy(() => openAiToolChoiceFunctionType).optional(),
    function: core.serialization.lazy(() => openAiToolChoiceFunctionInner),
  });
export const openAiToolChoiceFunctionResponse = openAiToolChoiceFunction;
export const openAiToolChoiceFunctionRequest = openAiToolChoiceFunction;
