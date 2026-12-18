import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getWhatsAppAccountResponseRequest,
  getWhatsAppAccountResponseResponse,
} from '../../api/types/GetWhatsAppAccountResponse';
import type { WhatsAppAccountType } from './WhatsAppAccountType';

export const GetWhatsAppAccountResponse: core.serialization.Schema<
  GetWhatsAppAccountResponse.Raw,
  ElevenLabs.GetWhatsAppAccountResponse
> = getWhatsAppAccountResponseResponse;

export declare namespace GetWhatsAppAccountResponse {
  export interface Raw {
    business_account_id: string;
    phone_number_id: string;
    business_account_name: string;
    phone_number_name: string;
    phone_number: string;
    account_type?: WhatsAppAccountType.Raw | null;
    assigned_agent_id?: string | null;
    enable_messaging?: boolean | null;
    enable_audio_message_response?: boolean | null;
    enable_typing_indicator?: boolean | null;
    assigned_agent_name: string | null;
    is_token_expired?: boolean | null;
  }
}
