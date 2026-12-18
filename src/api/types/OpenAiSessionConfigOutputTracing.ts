import * as core from '../../core';
import {
  OpenAiSessionConfigOutputTracing1,
  openAiSessionConfigOutputTracing1,
} from './OpenAiSessionConfigOutputTracing1';
import {
  OpenAiTracingConfiguration,
  openAiTracingConfiguration,
} from './OpenAiTracingConfiguration';

export type OpenAiSessionConfigOutputTracing =
  | OpenAiSessionConfigOutputTracing1
  | OpenAiTracingConfiguration;

export const openAiSessionConfigOutputTracing: core.serialization.Schema<
  any,
  OpenAiSessionConfigOutputTracing
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => openAiSessionConfigOutputTracing1),
  core.serialization.lazy(() => openAiTracingConfiguration),
]);
export const openAiSessionConfigOutputTracingResponse = openAiSessionConfigOutputTracing;
export const openAiSessionConfigOutputTracingRequest = openAiSessionConfigOutputTracing;
