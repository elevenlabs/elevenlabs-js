import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  openAiSessionConfigInputTracingRequest,
  openAiSessionConfigInputTracingResponse,
} from '../../api/types/OpenAiSessionConfigInputTracing';
import type { OpenAiSessionConfigInputTracing1 } from './OpenAiSessionConfigInputTracing1';
import type { OpenAiTracingConfiguration } from './OpenAiTracingConfiguration';

export const OpenAiSessionConfigInputTracing: core.serialization.Schema<
  OpenAiSessionConfigInputTracing.Raw,
  ElevenLabs.OpenAiSessionConfigInputTracing
> = openAiSessionConfigInputTracingResponse;

export declare namespace OpenAiSessionConfigInputTracing {
  export type Raw = OpenAiSessionConfigInputTracing1.Raw | OpenAiTracingConfiguration.Raw;
}
