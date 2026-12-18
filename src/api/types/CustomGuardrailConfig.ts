import * as core from '../../core';
import { GuardrailExecutionMode, guardrailExecutionMode } from './GuardrailExecutionMode';
import {
  CustomGuardrailConfigModel,
  customGuardrailConfigModel,
} from './CustomGuardrailConfigModel';
import { LlmServiceTier, llmServiceTier } from './LlmServiceTier';
import {
  CustomGuardrailConfigTriggerAction,
  customGuardrailConfigTriggerAction,
} from './CustomGuardrailConfigTriggerAction';

/**
 * Single custom guardrail configuration
 */
export interface CustomGuardrailConfig {
  isEnabled?: boolean;
  /** User-facing name for this guardrail */
  name: string;
  /** Instruction describing what to block, e.g. 'don't talk about politics' */
  prompt: string;
  executionMode?: GuardrailExecutionMode;
  /** LLM model to use for custom guardrail evaluation */
  model?: CustomGuardrailConfigModel;
  /** Request-time processing tier for a model.

STANDARD: default price and throughput.
FAST: pays a per-token price premium for higher throughput / lower latency.
    See OpenAI's fast mode: https://openai.com/api-fast-mode/ and, for Gemini, Vertex
    Priority PayGo: https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/priority-paygo */
  serviceTier?: LlmServiceTier;
  /** How much recent history the guardrail sees before the reply it evaluates, counted in user messages (the agent replies between them are included too). The guardrail always gets a single <conversation_history> transcript ending in the evaluated reply, marked 'AGENT [current reply]:'. 0 (default) adds no prior history (just that line); 1 adds the latest user message onward. */
  historyMessageCount?: number;
  triggerAction?: CustomGuardrailConfigTriggerAction;
  /** Have the LLM write a rationale before each decision. This improves accuracy and records why the guardrail triggered, but adds latency and token cost. Disabling is recommended only for simple rules or models with adaptive reasoning. */
  includeRationale?: boolean;
  /** Evaluate once against the complete non-TTS response instead of cumulative partials. Requires blocking mode. */
  evaluateFullResponseOnly?: boolean;
}
/**
 * zurg schema for the CustomGuardrailConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const customGuardrailConfig: core.serialization.Schema<any, CustomGuardrailConfig> =
  core.serialization.object({
    isEnabled: core.serialization.property('is_enabled', core.serialization.boolean().optional()),
    name: core.serialization.string(),
    prompt: core.serialization.string(),
    executionMode: core.serialization.property(
      'execution_mode',
      core.serialization.lazy(() => guardrailExecutionMode).optional(),
    ),
    model: core.serialization.lazy(() => customGuardrailConfigModel).optional(),
    serviceTier: core.serialization.property(
      'service_tier',
      core.serialization.lazy(() => llmServiceTier).optional(),
    ),
    historyMessageCount: core.serialization.property(
      'history_message_count',
      core.serialization.number().optional(),
    ),
    triggerAction: core.serialization.property(
      'trigger_action',
      core.serialization.lazy(() => customGuardrailConfigTriggerAction).optional(),
    ),
    includeRationale: core.serialization.property(
      'include_rationale',
      core.serialization.boolean().optional(),
    ),
    evaluateFullResponseOnly: core.serialization.property(
      'evaluate_full_response_only',
      core.serialization.boolean().optional(),
    ),
  });
export const customGuardrailConfigResponse = customGuardrailConfig;
export const customGuardrailConfigRequest = customGuardrailConfig;
