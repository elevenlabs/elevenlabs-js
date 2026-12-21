import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryTwilioPhoneCallModelRequest,
  conversationHistoryTwilioPhoneCallModelResponse,
} from '../../api/types/ConversationHistoryTwilioPhoneCallModel';
import type { CallResult } from './CallResult';
import type { ConversationHistoryTwilioPhoneCallModelType } from './ConversationHistoryTwilioPhoneCallModelType';
import type { TelephonyDirection } from './TelephonyDirection';

export const ConversationHistoryTwilioPhoneCallModel: core.serialization.Schema<
  ConversationHistoryTwilioPhoneCallModel.Raw,
  ElevenLabs.ConversationHistoryTwilioPhoneCallModel
> = conversationHistoryTwilioPhoneCallModelResponse as unknown as core.serialization.Schema<
  ConversationHistoryTwilioPhoneCallModel.Raw,
  ElevenLabs.ConversationHistoryTwilioPhoneCallModel
>;

export declare namespace ConversationHistoryTwilioPhoneCallModel {
  export interface Raw {
    direction: TelephonyDirection.Raw;
    phone_number_id: string;
    agent_number: string;
    external_number: string;
    call_result?: CallResult.Raw | null;
    type: ConversationHistoryTwilioPhoneCallModelType.Raw;
    stream_sid: string;
    call_sid: string;
  }
}
