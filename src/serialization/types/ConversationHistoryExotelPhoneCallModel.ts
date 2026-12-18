import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryExotelPhoneCallModelRequest,
  conversationHistoryExotelPhoneCallModelResponse,
} from '../../api/types/ConversationHistoryExotelPhoneCallModel';
import type { CallResult } from './CallResult';
import type { TelephonyDirection } from './TelephonyDirection';

export const ConversationHistoryExotelPhoneCallModel: core.serialization.Schema<
  ConversationHistoryExotelPhoneCallModel.Raw,
  ElevenLabs.ConversationHistoryExotelPhoneCallModel
> = conversationHistoryExotelPhoneCallModelResponse;

export declare namespace ConversationHistoryExotelPhoneCallModel {
  export interface Raw {
    direction: TelephonyDirection.Raw;
    phone_number_id: string;
    agent_number: string;
    external_number: string;
    call_result?: CallResult.Raw | null;
    stream_sid: string;
    call_sid: string;
  }
}
