import * as core from '../../core';
import {
  ConversationInitiationClientDataRequestInput,
  conversationInitiationClientDataRequestInput,
} from './ConversationInitiationClientDataRequestInput';

export interface OutboundCallRecipient {
  id?: string;
  phoneNumber?: string;
  whatsappUserId?: string;
  conversationInitiationClientData?: ConversationInitiationClientDataRequestInput;
}
/**
 * zurg schema for the OutboundCallRecipient model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const outboundCallRecipient: core.serialization.Schema<any, OutboundCallRecipient> =
  core.serialization.object({
    id: core.serialization.string().optional(),
    phoneNumber: core.serialization.property(
      'phone_number',
      core.serialization.string().optional(),
    ),
    whatsappUserId: core.serialization.property(
      'whatsapp_user_id',
      core.serialization.string().optional(),
    ),
    conversationInitiationClientData: core.serialization.property(
      'conversation_initiation_client_data',
      core.serialization.lazy(() => conversationInitiationClientDataRequestInput).optional(),
    ),
  });
export const outboundCallRecipientResponse = outboundCallRecipient;
export const outboundCallRecipientRequest = outboundCallRecipient;
