import * as core from '../../core';
import {
  OpenAiSessionConfigInputType,
  openAiSessionConfigInputType,
} from './OpenAiSessionConfigInputType';
import { RealtimeModel, realtimeModel } from './RealtimeModel';
import { OpenAiAudioConfigInput, openAiAudioConfigInput } from './OpenAiAudioConfigInput';
import {
  OpenAiSessionConfigInputToolsItem,
  openAiSessionConfigInputToolsItem,
} from './OpenAiSessionConfigInputToolsItem';
import {
  OpenAiSessionConfigInputToolChoice,
  openAiSessionConfigInputToolChoice,
} from './OpenAiSessionConfigInputToolChoice';
import {
  OpenAiSessionConfigInputMaxResponseOutputTokens,
  openAiSessionConfigInputMaxResponseOutputTokens,
} from './OpenAiSessionConfigInputMaxResponseOutputTokens';
import {
  OpenAiSessionConfigInputTurnDetection,
  openAiSessionConfigInputTurnDetection,
} from './OpenAiSessionConfigInputTurnDetection';
import {
  OpenAiSessionConfigInputTracing,
  openAiSessionConfigInputTracing,
} from './OpenAiSessionConfigInputTracing';
import {
  OpenAiSessionConfigInputTruncation,
  openAiSessionConfigInputTruncation,
} from './OpenAiSessionConfigInputTruncation';

export interface OpenAiSessionConfigInput {
  type?: OpenAiSessionConfigInputType;
  model?: RealtimeModel;
  instructions?: string;
  outputModalities?: string[];
  audio?: OpenAiAudioConfigInput;
  tools?: OpenAiSessionConfigInputToolsItem[];
  toolChoice?: OpenAiSessionConfigInputToolChoice;
  temperature?: number;
  maxResponseOutputTokens?: OpenAiSessionConfigInputMaxResponseOutputTokens;
  /** Maximum wall-clock duration of the session in seconds. The session is closed with code 1000 once it is exceeded. */
  maxDurationSeconds?: number;
  turnDetection?: OpenAiSessionConfigInputTurnDetection;
  tracing?: OpenAiSessionConfigInputTracing;
  include?: string[];
  parallelToolCalls?: boolean;
  reasoning?: Record<string, unknown>;
  truncation?: OpenAiSessionConfigInputTruncation;
  prompt?: Record<string, unknown>;
}
/**
 * zurg schema for the OpenAiSessionConfigInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const openAiSessionConfigInput: core.serialization.Schema<any, OpenAiSessionConfigInput> =
  core.serialization.object({
    type: core.serialization.lazy(() => openAiSessionConfigInputType).optional(),
    model: core.serialization.lazy(() => realtimeModel).optional(),
    instructions: core.serialization.string().optional(),
    outputModalities: core.serialization.property(
      'output_modalities',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    audio: core.serialization.lazy(() => openAiAudioConfigInput).optional(),
    tools: core.serialization
      .list(core.serialization.lazy(() => openAiSessionConfigInputToolsItem))
      .optional(),
    toolChoice: core.serialization.property(
      'tool_choice',
      core.serialization.lazy(() => openAiSessionConfigInputToolChoice).optional(),
    ),
    temperature: core.serialization.number().optional(),
    maxResponseOutputTokens: core.serialization.property(
      'max_response_output_tokens',
      core.serialization.lazy(() => openAiSessionConfigInputMaxResponseOutputTokens).optional(),
    ),
    maxDurationSeconds: core.serialization.property(
      'max_duration_seconds',
      core.serialization.number().optional(),
    ),
    turnDetection: core.serialization.property(
      'turn_detection',
      core.serialization.lazy(() => openAiSessionConfigInputTurnDetection).optional(),
    ),
    tracing: core.serialization.lazy(() => openAiSessionConfigInputTracing).optional(),
    include: core.serialization.list(core.serialization.string()).optional(),
    parallelToolCalls: core.serialization.property(
      'parallel_tool_calls',
      core.serialization.boolean().optional(),
    ),
    reasoning: core.serialization
      .record(core.serialization.string(), core.serialization.unknown())
      .optional(),
    truncation: core.serialization.lazy(() => openAiSessionConfigInputTruncation).optional(),
    prompt: core.serialization
      .record(core.serialization.string(), core.serialization.unknown())
      .optional(),
  });
export const openAiSessionConfigInputResponse = openAiSessionConfigInput;
export const openAiSessionConfigInputRequest = openAiSessionConfigInput;
