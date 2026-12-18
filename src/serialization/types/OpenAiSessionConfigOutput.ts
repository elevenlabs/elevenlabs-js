import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  openAiSessionConfigOutputRequest,
  openAiSessionConfigOutputResponse,
} from '../../api/types/OpenAiSessionConfigOutput';
import type { OpenAiAudioConfigOutput } from './OpenAiAudioConfigOutput';
import type { OpenAiSessionConfigOutputMaxResponseOutputTokens } from './OpenAiSessionConfigOutputMaxResponseOutputTokens';
import type { OpenAiSessionConfigOutputToolChoice } from './OpenAiSessionConfigOutputToolChoice';
import type { OpenAiSessionConfigOutputToolsItem } from './OpenAiSessionConfigOutputToolsItem';
import type { OpenAiSessionConfigOutputTracing } from './OpenAiSessionConfigOutputTracing';
import type { OpenAiSessionConfigOutputType } from './OpenAiSessionConfigOutputType';
import type { RealtimeModel } from './RealtimeModel';

export const OpenAiSessionConfigOutput: core.serialization.Schema<
  OpenAiSessionConfigOutput.Raw,
  ElevenLabs.OpenAiSessionConfigOutput
> = openAiSessionConfigOutputResponse;

export declare namespace OpenAiSessionConfigOutput {
  export interface Raw {
    type?: OpenAiSessionConfigOutputType.Raw | null;
    model?: RealtimeModel.Raw | null;
    instructions?: string | null;
    output_modalities?: string[] | null;
    audio?: OpenAiAudioConfigOutput.Raw | null;
    tools?: OpenAiSessionConfigOutputToolsItem.Raw[] | null;
    tool_choice?: OpenAiSessionConfigOutputToolChoice.Raw | null;
    temperature?: number | null;
    max_response_output_tokens?: OpenAiSessionConfigOutputMaxResponseOutputTokens.Raw | null;
    max_duration_seconds?: number | null;
    tracing?: OpenAiSessionConfigOutputTracing.Raw | null;
  }
}
