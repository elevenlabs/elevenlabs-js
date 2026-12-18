import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  outboundCallRecipientRequest,
  outboundCallRecipientResponse,
} from '../../api/types/OutboundCallRecipient';
import type { ConversationInitiationClientDataRequestInput } from './ConversationInitiationClientDataRequestInput';

export const OutboundCallRecipient: core.serialization.Schema<
  OutboundCallRecipient.Raw,
  ElevenLabs.OutboundCallRecipient
> = outboundCallRecipientResponse;

export declare namespace OutboundCallRecipient {
  export interface Raw {
    id?: string | null;
    phone_number?: string | null;
    whatsapp_user_id?: string | null;
    conversation_initiation_client_data?: ConversationInitiationClientDataRequestInput.Raw | null;
  }
}
