import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  updateWhatsAppAccountRequestRequest,
  updateWhatsAppAccountRequestResponse,
} from '../../../../../../api/resources/agents/resources/whatsappAccounts/types/UpdateWhatsAppAccountRequest';

export const UpdateWhatsAppAccountRequest: core.serialization.Schema<
  UpdateWhatsAppAccountRequest.Raw,
  ElevenLabs.agents.whatsappAccounts.UpdateWhatsAppAccountRequest
> = updateWhatsAppAccountRequestResponse;

export declare namespace UpdateWhatsAppAccountRequest {
  export interface Raw {
    assigned_agent_id?: string | null;
    enable_messaging?: boolean | null;
    enable_audio_message_response?: boolean | null;
    enable_typing_indicator?: boolean | null;
  }
}
