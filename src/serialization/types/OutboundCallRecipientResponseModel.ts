import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  outboundCallRecipientResponseModelRequest,
  outboundCallRecipientResponseModelResponse,
} from '../../api/types/OutboundCallRecipientResponseModel';
import type { BatchCallRecipientStatus } from './BatchCallRecipientStatus';
import type { ConversationInitiationClientDataInternal } from './ConversationInitiationClientDataInternal';

export const OutboundCallRecipientResponseModel: core.serialization.Schema<
  OutboundCallRecipientResponseModel.Raw,
  ElevenLabs.OutboundCallRecipientResponseModel
> = outboundCallRecipientResponseModelResponse;

export declare namespace OutboundCallRecipientResponseModel {
  export interface Raw {
    id: string;
    phone_number?: string | null;
    whatsapp_user_id?: string | null;
    status: BatchCallRecipientStatus.Raw;
    created_at_unix: number;
    updated_at_unix: number;
    conversation_id: string | null;
    conversation_initiation_client_data?: ConversationInitiationClientDataInternal.Raw | null;
  }
}
