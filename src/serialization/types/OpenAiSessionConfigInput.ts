import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  openAiSessionConfigInputRequest,
  openAiSessionConfigInputResponse,
} from '../../api/types/OpenAiSessionConfigInput';
import type { OpenAiAudioConfigInput } from './OpenAiAudioConfigInput';
import type { OpenAiSessionConfigInputMaxResponseOutputTokens } from './OpenAiSessionConfigInputMaxResponseOutputTokens';
import type { OpenAiSessionConfigInputToolChoice } from './OpenAiSessionConfigInputToolChoice';
import type { OpenAiSessionConfigInputToolsItem } from './OpenAiSessionConfigInputToolsItem';
import type { OpenAiSessionConfigInputTracing } from './OpenAiSessionConfigInputTracing';
import type { OpenAiSessionConfigInputTruncation } from './OpenAiSessionConfigInputTruncation';
import type { OpenAiSessionConfigInputTurnDetection } from './OpenAiSessionConfigInputTurnDetection';
import type { OpenAiSessionConfigInputType } from './OpenAiSessionConfigInputType';
import type { RealtimeModel } from './RealtimeModel';

export const OpenAiSessionConfigInput: core.serialization.Schema<
  OpenAiSessionConfigInput.Raw,
  ElevenLabs.OpenAiSessionConfigInput
> = openAiSessionConfigInputResponse;

export declare namespace OpenAiSessionConfigInput {
  export interface Raw {
    type?: OpenAiSessionConfigInputType.Raw | null;
    model?: RealtimeModel.Raw | null;
    instructions?: string | null;
    output_modalities?: string[] | null;
    audio?: OpenAiAudioConfigInput.Raw | null;
    tools?: OpenAiSessionConfigInputToolsItem.Raw[] | null;
    tool_choice?: OpenAiSessionConfigInputToolChoice.Raw | null;
    temperature?: number | null;
    max_response_output_tokens?: OpenAiSessionConfigInputMaxResponseOutputTokens.Raw | null;
    max_duration_seconds?: number | null;
    turn_detection?: OpenAiSessionConfigInputTurnDetection.Raw | null;
    tracing?: OpenAiSessionConfigInputTracing.Raw | null;
    include?: string[] | null;
    parallel_tool_calls?: boolean | null;
    reasoning?: Record<string, unknown> | null;
    truncation?: OpenAiSessionConfigInputTruncation.Raw | null;
    prompt?: Record<string, unknown> | null;
  }
}
