import * as core from '../../core';
import { BatchCallRecipientStatus, batchCallRecipientStatus } from './BatchCallRecipientStatus';
import {
  ConversationInitiationClientDataInternal,
  conversationInitiationClientDataInternal,
} from './ConversationInitiationClientDataInternal';

export interface OutboundCallRecipientResponseModel {
  id: string;
  phoneNumber?: string;
  whatsappUserId?: string;
  status: BatchCallRecipientStatus;
  createdAtUnix: number;
  updatedAtUnix: number;
  conversationId?: string;
  conversationInitiationClientData?: ConversationInitiationClientDataInternal;
}
/**
 * zurg schema for the OutboundCallRecipientResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const outboundCallRecipientResponseModel: core.serialization.Schema<
  any,
  OutboundCallRecipientResponseModel
> = core.serialization.object({
  id: core.serialization.string(),
  phoneNumber: core.serialization.property('phone_number', core.serialization.string().optional()),
  whatsappUserId: core.serialization.property(
    'whatsapp_user_id',
    core.serialization.string().optional(),
  ),
  status: core.serialization.lazy(() => batchCallRecipientStatus),
  createdAtUnix: core.serialization.property('created_at_unix', core.serialization.number()),
  updatedAtUnix: core.serialization.property('updated_at_unix', core.serialization.number()),
  conversationId: core.serialization.property(
    'conversation_id',
    core.serialization.string().optional(),
  ),
  conversationInitiationClientData: core.serialization.property(
    'conversation_initiation_client_data',
    core.serialization.lazy(() => conversationInitiationClientDataInternal).optional(),
  ),
});
export const outboundCallRecipientResponseModelResponse = outboundCallRecipientResponseModel;
export const outboundCallRecipientResponseModelRequest = outboundCallRecipientResponseModel;
