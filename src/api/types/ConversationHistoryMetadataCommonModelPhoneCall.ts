import * as core from '../../core';
import {
  ConversationHistoryTwilioPhoneCallModel as _ConversationHistoryTwilioPhoneCallModel,
  conversationHistoryTwilioPhoneCallModel,
} from './ConversationHistoryTwilioPhoneCallModel';
import {
  ConversationHistoryExotelPhoneCallModel as _ConversationHistoryExotelPhoneCallModel,
  conversationHistoryExotelPhoneCallModel,
} from './ConversationHistoryExotelPhoneCallModel';
import {
  ConversationHistorySipTrunkingPhoneCallModel as _ConversationHistorySipTrunkingPhoneCallModel,
  conversationHistorySipTrunkingPhoneCallModel,
} from './ConversationHistorySipTrunkingPhoneCallModel';

export type ConversationHistoryMetadataCommonModelPhoneCall =
  | ConversationHistoryMetadataCommonModelPhoneCall.Twilio
  | ConversationHistoryMetadataCommonModelPhoneCall.Exotel
  | ConversationHistoryMetadataCommonModelPhoneCall.SipTrunking;

export namespace ConversationHistoryMetadataCommonModelPhoneCall {
  export interface Twilio extends _ConversationHistoryTwilioPhoneCallModel {
    type: 'twilio';
  }
  export interface Exotel extends _ConversationHistoryExotelPhoneCallModel {
    type: 'exotel';
  }
  export interface SipTrunking extends _ConversationHistorySipTrunkingPhoneCallModel {
    type: 'sip_trunking';
  }
}

export const conversationHistoryMetadataCommonModelPhoneCall: core.serialization.Schema<
  any,
  ConversationHistoryMetadataCommonModelPhoneCall
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  twilio: core.serialization.lazyObject(
    () =>
      conversationHistoryTwilioPhoneCallModel as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
  exotel: core.serialization.lazyObject(
    () =>
      conversationHistoryExotelPhoneCallModel as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
  sip_trunking: core.serialization.lazyObject(
    () =>
      conversationHistorySipTrunkingPhoneCallModel as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
});
export const conversationHistoryMetadataCommonModelPhoneCallResponse =
  conversationHistoryMetadataCommonModelPhoneCall;
export const conversationHistoryMetadataCommonModelPhoneCallRequest =
  conversationHistoryMetadataCommonModelPhoneCall;
