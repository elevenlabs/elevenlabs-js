import * as core from '../../core';
import {
  ConversationInitiationClientDataRequestInput,
  conversationInitiationClientDataRequestInput,
} from './ConversationInitiationClientDataRequestInput';

export interface SubmitCampaignRecipient {
  /** The number to call, in E.164 format such as `+14155550100`. */
  phoneNumber?: string;
  /** More numbers to call, in order after `phone_number`. The lead moves on to the next one when calls to its current number keep failing. */
  phoneNumbers?: string[];
  /** The contact's WhatsApp user ID. WhatsApp campaigns use it instead of the phone numbers. */
  whatsappUserId?: string;
  /** Your identifier for the recipient, returned as its lead's `recipient_id`. */
  id?: string;
  /** IANA timezone to read the calling windows and callback times in for this recipient, overriding the campaign's. */
  timezoneOverride?: string;
  /** Dynamic variables and overrides for this recipient's calls. */
  conversationInitiationClientData?: ConversationInitiationClientDataRequestInput;
}
/**
 * zurg schema for the SubmitCampaignRecipient model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const submitCampaignRecipient: core.serialization.Schema<any, SubmitCampaignRecipient> =
  core.serialization.object({
    phoneNumber: core.serialization.property(
      'phone_number',
      core.serialization.string().optional(),
    ),
    phoneNumbers: core.serialization.property(
      'phone_numbers',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    whatsappUserId: core.serialization.property(
      'whatsapp_user_id',
      core.serialization.string().optional(),
    ),
    id: core.serialization.string().optional(),
    timezoneOverride: core.serialization.property(
      'timezone_override',
      core.serialization.string().optional(),
    ),
    conversationInitiationClientData: core.serialization.property(
      'conversation_initiation_client_data',
      core.serialization.lazy(() => conversationInitiationClientDataRequestInput).optional(),
    ),
  });
export const submitCampaignRecipientResponse = submitCampaignRecipient;
export const submitCampaignRecipientRequest = submitCampaignRecipient;
