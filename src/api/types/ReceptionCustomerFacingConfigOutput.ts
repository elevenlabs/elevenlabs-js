import * as core from '../../core';
import { Llm, llm } from './Llm';
import { LlmReasoningEffort, llmReasoningEffort } from './LlmReasoningEffort';
import { ReceptionTurnEagerness, receptionTurnEagerness } from './ReceptionTurnEagerness';
import { FirstMessageMode, firstMessageMode } from './FirstMessageMode';
import { AgentRule, agentRule } from './AgentRule';
import { ReceptionTransferRule, receptionTransferRule } from './ReceptionTransferRule';
import { ReceptionProcedure, receptionProcedure } from './ReceptionProcedure';
import { StrippedStr } from './StrippedStr';
import { SupportedLang } from './SupportedLang';

export interface ReceptionCustomerFacingConfigOutput {
  additionalInstructions?: StrippedStr;
  /** Personality traits for the receptionist, e.g. `['professional', 'concise']`. */
  toneTraits?: StrippedStr[];
  /** Details the agent should always try to collect from callers (presets + custom labels, e.g. ['full name', 'phone number']). */
  detailsToCollect?: StrippedStr[];
  /** Model the receptionist runs on. Null uses the default. */
  llm?: Llm;
  /** Reasoning effort for the receptionist's model, up to `medium` and only among the efforts the model supports. Null uses the model's default. */
  reasoningEffort?: LlmReasoningEffort;
  /** When true, the whole knowledge base is given to the receptionist up front instead of searched on each turn. Faster, but only for small knowledge bases; larger ones are still searched. */
  disableRag?: boolean;
  /** Filter out far-field human speech before transcription. */
  backgroundVoiceDetection?: boolean;
  /** How quickly the receptionist decides the caller has finished speaking. */
  turnEagerness?: ReceptionTurnEagerness;
  /** ElevenLabs voice ID */
  voiceId?: string;
  language?: SupportedLang;
  /** Additional language codes the agent can communicate in */
  additionalLanguages?: SupportedLang[];
  /** The first message the agent says when starting a conversation */
  firstMessage?: string;
  /** How the receptionist's greeting plays. */
  firstMessageMode?: FirstMessageMode;
  /** Allow the end_call system tool during conversations. */
  enableEndCallTool?: boolean;
  /** Allow the skip_turn system tool during conversations. */
  enableSkipTurnTool?: boolean;
  /** Allow the play_keypad_touch_tone (DTMF) system tool during conversations. When enabled, the receptionist can play touch-tone digits on a live call to navigate automated phone menus or answer carrier prompts such as a 'press 1 to accept' call-screening step. */
  enablePlayKeypadTouchToneTool?: boolean;
  /** Behavioral rules this agent must follow. */
  agentRules?: AgentRule[];
  /** Phone numbers this agent can transfer calls to. */
  transferRules?: ReceptionTransferRule[];
  /** Show the business's own number, rather than the caller's, as the caller ID on transferred calls. */
  hideCallerNumberOnTransfers?: boolean;
  /** Legacy per-receptionist switch for recording after a transfer, superseded by the workspace's agent-info record_after_transfers. Only read to seed that setting for agent info saved before it existed; changing it here has no effect. */
  recordAfterTransfers?: boolean;
  /** Standard operating procedures (SOPs) this agent can run on calls. */
  procedures?: ReceptionProcedure[];
  /** When enabled, the receptionist may only look up or modify appointments and client records tied to the caller's verified phone number. */
  enableSecureMode?: boolean;
  /** When enabled, inbound calls to US numbers are screened before the receptionist answers: calls whose caller ID failed carrier (STIR/SHAKEN) verification are rejected, and unknown callers whose caller ID the carrier could not vouch for must press a key to be connected. Forwarded calls often fail verification, so a failed forwarded call is challenged instead of rejected. */
  enableSpamProtection?: boolean;
}
/**
 * zurg schema for the ReceptionCustomerFacingConfigOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionCustomerFacingConfigOutput: core.serialization.Schema<
  any,
  ReceptionCustomerFacingConfigOutput
> = core.serialization.object({
  additionalInstructions: core.serialization.property(
    'additional_instructions',
    core.serialization.string().optional(),
  ),
  toneTraits: core.serialization.property(
    'tone_traits',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  detailsToCollect: core.serialization.property(
    'details_to_collect',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  llm: core.serialization.lazy(() => llm).optional(),
  reasoningEffort: core.serialization.property(
    'reasoning_effort',
    core.serialization.lazy(() => llmReasoningEffort).optional(),
  ),
  disableRag: core.serialization.property('disable_rag', core.serialization.boolean().optional()),
  backgroundVoiceDetection: core.serialization.property(
    'background_voice_detection',
    core.serialization.boolean().optional(),
  ),
  turnEagerness: core.serialization.property(
    'turn_eagerness',
    core.serialization.lazy(() => receptionTurnEagerness).optional(),
  ),
  voiceId: core.serialization.property('voice_id', core.serialization.string().optional()),
  language: core.serialization.string().optional(),
  additionalLanguages: core.serialization.property(
    'additional_languages',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  firstMessage: core.serialization.property(
    'first_message',
    core.serialization.string().optional(),
  ),
  firstMessageMode: core.serialization.property(
    'first_message_mode',
    core.serialization.lazy(() => firstMessageMode).optional(),
  ),
  enableEndCallTool: core.serialization.property(
    'enable_end_call_tool',
    core.serialization.boolean().optional(),
  ),
  enableSkipTurnTool: core.serialization.property(
    'enable_skip_turn_tool',
    core.serialization.boolean().optional(),
  ),
  enablePlayKeypadTouchToneTool: core.serialization.property(
    'enable_play_keypad_touch_tone_tool',
    core.serialization.boolean().optional(),
  ),
  agentRules: core.serialization.property(
    'agent_rules',
    core.serialization.list(core.serialization.lazy(() => agentRule)).optional(),
  ),
  transferRules: core.serialization.property(
    'transfer_rules',
    core.serialization.list(core.serialization.lazy(() => receptionTransferRule)).optional(),
  ),
  hideCallerNumberOnTransfers: core.serialization.property(
    'hide_caller_number_on_transfers',
    core.serialization.boolean().optional(),
  ),
  recordAfterTransfers: core.serialization.property(
    'record_after_transfers',
    core.serialization.boolean().optional(),
  ),
  procedures: core.serialization.list(core.serialization.lazy(() => receptionProcedure)).optional(),
  enableSecureMode: core.serialization.property(
    'enable_secure_mode',
    core.serialization.boolean().optional(),
  ),
  enableSpamProtection: core.serialization.property(
    'enable_spam_protection',
    core.serialization.boolean().optional(),
  ),
});
export const receptionCustomerFacingConfigOutputResponse = receptionCustomerFacingConfigOutput;
export const receptionCustomerFacingConfigOutputRequest = receptionCustomerFacingConfigOutput;
