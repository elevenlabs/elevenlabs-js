import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  submitCampaignRecipientRequest,
  submitCampaignRecipientResponse,
} from '../../api/types/SubmitCampaignRecipient';
import type { ConversationInitiationClientDataRequestInput } from './ConversationInitiationClientDataRequestInput';

export const SubmitCampaignRecipient: core.serialization.Schema<
  SubmitCampaignRecipient.Raw,
  ElevenLabs.SubmitCampaignRecipient
> = submitCampaignRecipientResponse;

export declare namespace SubmitCampaignRecipient {
  export interface Raw {
    phone_number?: string | null;
    phone_numbers?: string[] | null;
    whatsapp_user_id?: string | null;
    id?: string | null;
    timezone_override?: string | null;
    conversation_initiation_client_data?: ConversationInitiationClientDataRequestInput.Raw | null;
  }
}
