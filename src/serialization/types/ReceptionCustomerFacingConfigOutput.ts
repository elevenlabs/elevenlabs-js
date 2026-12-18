import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionCustomerFacingConfigOutputRequest,
  receptionCustomerFacingConfigOutputResponse,
} from '../../api/types/ReceptionCustomerFacingConfigOutput';
import type { AgentRule } from './AgentRule';
import type { FirstMessageMode } from './FirstMessageMode';
import type { Llm } from './Llm';
import type { LlmReasoningEffort } from './LlmReasoningEffort';
import type { ReceptionProcedure } from './ReceptionProcedure';
import type { ReceptionTransferRule } from './ReceptionTransferRule';
import type { ReceptionTurnEagerness } from './ReceptionTurnEagerness';
import type { StrippedStr } from '../../api/types/StrippedStr';
import type { SupportedLang } from '../../api/types/SupportedLang';

export const ReceptionCustomerFacingConfigOutput: core.serialization.Schema<
  ReceptionCustomerFacingConfigOutput.Raw,
  ElevenLabs.ReceptionCustomerFacingConfigOutput
> = receptionCustomerFacingConfigOutputResponse;

export declare namespace ReceptionCustomerFacingConfigOutput {
  export interface Raw {
    additional_instructions?: StrippedStr | null;
    tone_traits?: StrippedStr[] | null;
    details_to_collect?: StrippedStr[] | null;
    llm?: Llm.Raw | null;
    reasoning_effort?: LlmReasoningEffort.Raw | null;
    disable_rag?: boolean | null;
    background_voice_detection?: boolean | null;
    turn_eagerness?: ReceptionTurnEagerness.Raw | null;
    voice_id?: string | null;
    language?: SupportedLang | null;
    additional_languages?: SupportedLang[] | null;
    first_message?: string | null;
    first_message_mode?: FirstMessageMode.Raw | null;
    enable_end_call_tool?: boolean | null;
    enable_skip_turn_tool?: boolean | null;
    enable_play_keypad_touch_tone_tool?: boolean | null;
    agent_rules?: AgentRule.Raw[] | null;
    transfer_rules?: ReceptionTransferRule.Raw[] | null;
    hide_caller_number_on_transfers?: boolean | null;
    record_after_transfers?: boolean | null;
    procedures?: ReceptionProcedure.Raw[] | null;
    enable_secure_mode?: boolean | null;
    enable_spam_protection?: boolean | null;
  }
}
