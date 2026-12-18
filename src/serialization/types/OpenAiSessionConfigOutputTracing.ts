import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  openAiSessionConfigOutputTracingRequest,
  openAiSessionConfigOutputTracingResponse,
} from '../../api/types/OpenAiSessionConfigOutputTracing';
import type { OpenAiSessionConfigOutputTracing1 } from './OpenAiSessionConfigOutputTracing1';
import type { OpenAiTracingConfiguration } from './OpenAiTracingConfiguration';

export const OpenAiSessionConfigOutputTracing: core.serialization.Schema<
  OpenAiSessionConfigOutputTracing.Raw,
  ElevenLabs.OpenAiSessionConfigOutputTracing
> = openAiSessionConfigOutputTracingResponse;

export declare namespace OpenAiSessionConfigOutputTracing {
  export type Raw = OpenAiSessionConfigOutputTracing1.Raw | OpenAiTracingConfiguration.Raw;
}
