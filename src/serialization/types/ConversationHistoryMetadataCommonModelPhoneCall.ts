import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryMetadataCommonModelPhoneCallRequest,
  conversationHistoryMetadataCommonModelPhoneCallResponse,
} from '../../api/types/ConversationHistoryMetadataCommonModelPhoneCall';
import type { ConversationHistoryExotelPhoneCallModel as _ConversationHistoryExotelPhoneCallModel } from './ConversationHistoryExotelPhoneCallModel';
import type { ConversationHistorySipTrunkingPhoneCallModel as _ConversationHistorySipTrunkingPhoneCallModel } from './ConversationHistorySipTrunkingPhoneCallModel';
import type { ConversationHistoryTwilioPhoneCallModel as _ConversationHistoryTwilioPhoneCallModel } from './ConversationHistoryTwilioPhoneCallModel';

export const ConversationHistoryMetadataCommonModelPhoneCall: core.serialization.Schema<
  ConversationHistoryMetadataCommonModelPhoneCall.Raw,
  ElevenLabs.ConversationHistoryMetadataCommonModelPhoneCall
> = conversationHistoryMetadataCommonModelPhoneCallResponse;

export declare namespace ConversationHistoryMetadataCommonModelPhoneCall {
  export type Raw =
    | ConversationHistoryMetadataCommonModelPhoneCall.Twilio
    | ConversationHistoryMetadataCommonModelPhoneCall.Exotel
    | ConversationHistoryMetadataCommonModelPhoneCall.SipTrunking;

  export interface Twilio extends _ConversationHistoryTwilioPhoneCallModel.Raw {
    type: 'twilio';
  }
  export type Exotel = Omit<_ConversationHistoryExotelPhoneCallModel.Raw, 'type'> & {
    type: 'exotel';
  };
  export interface SipTrunking extends _ConversationHistorySipTrunkingPhoneCallModel.Raw {
    type: 'sip_trunking';
  }
}
