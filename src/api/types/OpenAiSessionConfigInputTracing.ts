import * as core from '../../core';
import {
  OpenAiSessionConfigInputTracing1,
  openAiSessionConfigInputTracing1,
} from './OpenAiSessionConfigInputTracing1';
import {
  OpenAiTracingConfiguration,
  openAiTracingConfiguration,
} from './OpenAiTracingConfiguration';

export type OpenAiSessionConfigInputTracing =
  | OpenAiSessionConfigInputTracing1
  | OpenAiTracingConfiguration;

export const openAiSessionConfigInputTracing: core.serialization.Schema<
  any,
  OpenAiSessionConfigInputTracing
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => openAiSessionConfigInputTracing1),
  core.serialization.lazy(() => openAiTracingConfiguration),
]);
export const openAiSessionConfigInputTracingResponse = openAiSessionConfigInputTracing;
export const openAiSessionConfigInputTracingRequest = openAiSessionConfigInputTracing;
