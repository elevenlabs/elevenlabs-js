import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { openAiSessionConfigOutputTracing1 } from '../../api/types/OpenAiSessionConfigOutputTracing1';

export const OpenAiSessionConfigOutputTracing1: core.serialization.Schema<
  OpenAiSessionConfigOutputTracing1.Raw,
  ElevenLabs.OpenAiSessionConfigOutputTracing1
> = openAiSessionConfigOutputTracing1;

export declare namespace OpenAiSessionConfigOutputTracing1 {
  export type Raw = 'auto';
}
