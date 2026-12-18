import * as core from '../../core';
import {
  WhatsAppConversationInfoDirection,
  whatsAppConversationInfoDirection,
} from './WhatsAppConversationInfoDirection';
import { WhatsAppRecipient, whatsAppRecipient } from './WhatsAppRecipient';
import {
  WhatsAppCallPermissionRequest,
  whatsAppCallPermissionRequest,
} from './WhatsAppCallPermissionRequest';
import { CallResult, callResult } from './CallResult';
import { WhatsAppOpeningMessage, whatsAppOpeningMessage } from './WhatsAppOpeningMessage';

export interface WhatsAppConversationInfo {
  direction?: WhatsAppConversationInfoDirection;
  whatsappPhoneNumberId?: string;
  whatsappUserId: string;
  awaitingFirstUserMessage?: boolean;
  recipient?: WhatsAppRecipient;
  callPermissionRequest?: WhatsAppCallPermissionRequest;
  callResult?: CallResult;
  openingMessage?: WhatsAppOpeningMessage;
}
/**
 * zurg schema for the WhatsAppConversationInfo model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const whatsAppConversationInfo: core.serialization.Schema<any, WhatsAppConversationInfo> =
  core.serialization.object({
    direction: core.serialization.lazy(() => whatsAppConversationInfoDirection).optional(),
    whatsappPhoneNumberId: core.serialization.property(
      'whatsapp_phone_number_id',
      core.serialization.string().optional(),
    ),
    whatsappUserId: core.serialization.property('whatsapp_user_id', core.serialization.string()),
    awaitingFirstUserMessage: core.serialization.property(
      'awaiting_first_user_message',
      core.serialization.boolean().optional(),
    ),
    recipient: core.serialization.lazy(() => whatsAppRecipient).optional(),
    callPermissionRequest: core.serialization.property(
      'call_permission_request',
      core.serialization.lazy(() => whatsAppCallPermissionRequest).optional(),
    ),
    callResult: core.serialization.property(
      'call_result',
      core.serialization.lazy(() => callResult).optional(),
    ),
    openingMessage: core.serialization.property(
      'opening_message',
      core.serialization.lazy(() => whatsAppOpeningMessage).optional(),
    ),
  });
export const whatsAppConversationInfoResponse = whatsAppConversationInfo;
export const whatsAppConversationInfoRequest = whatsAppConversationInfo;
