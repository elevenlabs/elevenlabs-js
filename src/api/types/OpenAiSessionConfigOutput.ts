import * as core from '../../core';
import {
  OpenAiSessionConfigOutputType,
  openAiSessionConfigOutputType,
} from './OpenAiSessionConfigOutputType';
import { RealtimeModel, realtimeModel } from './RealtimeModel';
import { OpenAiAudioConfigOutput, openAiAudioConfigOutput } from './OpenAiAudioConfigOutput';
import {
  OpenAiSessionConfigOutputToolsItem,
  openAiSessionConfigOutputToolsItem,
} from './OpenAiSessionConfigOutputToolsItem';
import {
  OpenAiSessionConfigOutputToolChoice,
  openAiSessionConfigOutputToolChoice,
} from './OpenAiSessionConfigOutputToolChoice';
import {
  OpenAiSessionConfigOutputMaxResponseOutputTokens,
  openAiSessionConfigOutputMaxResponseOutputTokens,
} from './OpenAiSessionConfigOutputMaxResponseOutputTokens';
import {
  OpenAiSessionConfigOutputTracing,
  openAiSessionConfigOutputTracing,
} from './OpenAiSessionConfigOutputTracing';

export interface OpenAiSessionConfigOutput {
  type?: OpenAiSessionConfigOutputType;
  model?: RealtimeModel;
  instructions?: string;
  outputModalities?: string[];
  audio?: OpenAiAudioConfigOutput;
  tools?: OpenAiSessionConfigOutputToolsItem[];
  toolChoice?: OpenAiSessionConfigOutputToolChoice;
  temperature?: number;
  maxResponseOutputTokens?: OpenAiSessionConfigOutputMaxResponseOutputTokens;
  /** Maximum wall-clock duration of the session in seconds. The session is closed with code 1000 once it is exceeded. */
  maxDurationSeconds?: number;
  tracing?: OpenAiSessionConfigOutputTracing;
}
/**
 * zurg schema for the OpenAiSessionConfigOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const openAiSessionConfigOutput: core.serialization.Schema<any, OpenAiSessionConfigOutput> =
  core.serialization.object({
    type: core.serialization.lazy(() => openAiSessionConfigOutputType).optional(),
    model: core.serialization.lazy(() => realtimeModel).optional(),
    instructions: core.serialization.string().optional(),
    outputModalities: core.serialization.property(
      'output_modalities',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    audio: core.serialization.lazy(() => openAiAudioConfigOutput).optional(),
    tools: core.serialization
      .list(core.serialization.lazy(() => openAiSessionConfigOutputToolsItem))
      .optional(),
    toolChoice: core.serialization.property(
      'tool_choice',
      core.serialization.lazy(() => openAiSessionConfigOutputToolChoice).optional(),
    ),
    temperature: core.serialization.number().optional(),
    maxResponseOutputTokens: core.serialization.property(
      'max_response_output_tokens',
      core.serialization.lazy(() => openAiSessionConfigOutputMaxResponseOutputTokens).optional(),
    ),
    maxDurationSeconds: core.serialization.property(
      'max_duration_seconds',
      core.serialization.number().optional(),
    ),
    tracing: core.serialization.lazy(() => openAiSessionConfigOutputTracing).optional(),
  });
export const openAiSessionConfigOutputResponse = openAiSessionConfigOutput;
export const openAiSessionConfigOutputRequest = openAiSessionConfigOutput;
