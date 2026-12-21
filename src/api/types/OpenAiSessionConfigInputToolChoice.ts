import * as core from '../../core';
import { OpenAiToolChoiceFunction, openAiToolChoiceFunction } from './OpenAiToolChoiceFunction';

export type OpenAiSessionConfigInputToolChoice = string | OpenAiToolChoiceFunction;

export const openAiSessionConfigInputToolChoice: core.serialization.Schema<
  any,
  OpenAiSessionConfigInputToolChoice
> = core.serialization.undiscriminatedUnion([
  core.serialization.string(),
  core.serialization.lazy(() => openAiToolChoiceFunction),
]);
export const openAiSessionConfigInputToolChoiceResponse = openAiSessionConfigInputToolChoice;
export const openAiSessionConfigInputToolChoiceRequest = openAiSessionConfigInputToolChoice;
