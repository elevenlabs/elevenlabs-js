import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { openAiSessionConfigInputTracing1 } from '../../api/types/OpenAiSessionConfigInputTracing1';

export const OpenAiSessionConfigInputTracing1: core.serialization.Schema<
  OpenAiSessionConfigInputTracing1.Raw,
  ElevenLabs.OpenAiSessionConfigInputTracing1
> = openAiSessionConfigInputTracing1;

export declare namespace OpenAiSessionConfigInputTracing1 {
  export type Raw = 'auto';
}
