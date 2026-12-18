import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  whatsAppConversationInfoRequest,
  whatsAppConversationInfoResponse,
} from '../../api/types/WhatsAppConversationInfo';
import type { CallResult } from './CallResult';
import type { WhatsAppCallPermissionRequest } from './WhatsAppCallPermissionRequest';
import type { WhatsAppConversationInfoDirection } from './WhatsAppConversationInfoDirection';
import type { WhatsAppOpeningMessage } from './WhatsAppOpeningMessage';
import type { WhatsAppRecipient } from './WhatsAppRecipient';

export const WhatsAppConversationInfo: core.serialization.Schema<
  WhatsAppConversationInfo.Raw,
  ElevenLabs.WhatsAppConversationInfo
> = whatsAppConversationInfoResponse;

export declare namespace WhatsAppConversationInfo {
  export interface Raw {
    direction?: WhatsAppConversationInfoDirection.Raw | null;
    whatsapp_phone_number_id?: string | null;
    whatsapp_user_id: string;
    awaiting_first_user_message?: boolean | null;
    recipient?: WhatsAppRecipient.Raw | null;
    call_permission_request?: WhatsAppCallPermissionRequest.Raw | null;
    call_result?: CallResult.Raw | null;
    opening_message?: WhatsAppOpeningMessage.Raw | null;
  }
}
