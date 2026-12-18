import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistorySipTrunkingPhoneCallModelRequest,
  conversationHistorySipTrunkingPhoneCallModelResponse,
} from '../../api/types/ConversationHistorySipTrunkingPhoneCallModel';
import type { CallResult } from './CallResult';
import type { ConversationHistorySipTrunkingPhoneCallModelType } from './ConversationHistorySipTrunkingPhoneCallModelType';
import type { TelephonyDirection } from './TelephonyDirection';

export const ConversationHistorySipTrunkingPhoneCallModel: core.serialization.Schema<
  ConversationHistorySipTrunkingPhoneCallModel.Raw,
  ElevenLabs.ConversationHistorySipTrunkingPhoneCallModel
> = conversationHistorySipTrunkingPhoneCallModelResponse as unknown as core.serialization.Schema<
  ConversationHistorySipTrunkingPhoneCallModel.Raw,
  ElevenLabs.ConversationHistorySipTrunkingPhoneCallModel
>;

export declare namespace ConversationHistorySipTrunkingPhoneCallModel {
  export interface Raw {
    direction: TelephonyDirection.Raw;
    phone_number_id: string;
    agent_number: string;
    external_number: string;
    call_result?: CallResult.Raw | null;
    type: ConversationHistorySipTrunkingPhoneCallModelType.Raw;
    call_id?: string | null;
    call_sid: string;
    conference_transfer_sip_call_id?: string | null;
    sip_header_dynamic_variables?: Record<string, string> | null;
  }
}
