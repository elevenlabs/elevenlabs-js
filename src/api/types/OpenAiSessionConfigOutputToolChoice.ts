import * as core from '../../core';
import { OpenAiToolChoiceFunction, openAiToolChoiceFunction } from './OpenAiToolChoiceFunction';

export type OpenAiSessionConfigOutputToolChoice = string | OpenAiToolChoiceFunction;

export const openAiSessionConfigOutputToolChoice: core.serialization.Schema<
  any,
  OpenAiSessionConfigOutputToolChoice
> = core.serialization.undiscriminatedUnion([
  core.serialization.string(),
  core.serialization.lazy(() => openAiToolChoiceFunction),
]);
export const openAiSessionConfigOutputToolChoiceResponse = openAiSessionConfigOutputToolChoice;
export const openAiSessionConfigOutputToolChoiceRequest = openAiSessionConfigOutputToolChoice;
