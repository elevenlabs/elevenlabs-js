import * as core from '../../core';
import { WhatsAppAccountType, whatsAppAccountType } from './WhatsAppAccountType';

export interface GetWhatsAppAccountResponse {
  businessAccountId: string;
  phoneNumberId: string;
  businessAccountName: string;
  phoneNumberName: string;
  phoneNumber: string;
  accountType?: WhatsAppAccountType;
  assignedAgentId?: string;
  enableMessaging?: boolean;
  enableAudioMessageResponse?: boolean;
  enableTypingIndicator?: boolean;
  assignedAgentName?: string;
  isTokenExpired?: boolean;
}
/**
 * zurg schema for the GetWhatsAppAccountResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getWhatsAppAccountResponse: core.serialization.Schema<
  any,
  GetWhatsAppAccountResponse
> = core.serialization.object({
  businessAccountId: core.serialization.property(
    'business_account_id',
    core.serialization.string(),
  ),
  phoneNumberId: core.serialization.property('phone_number_id', core.serialization.string()),
  businessAccountName: core.serialization.property(
    'business_account_name',
    core.serialization.string(),
  ),
  phoneNumberName: core.serialization.property('phone_number_name', core.serialization.string()),
  phoneNumber: core.serialization.property('phone_number', core.serialization.string()),
  accountType: core.serialization.property(
    'account_type',
    core.serialization.lazy(() => whatsAppAccountType).optional(),
  ),
  assignedAgentId: core.serialization.property(
    'assigned_agent_id',
    core.serialization.string().optional(),
  ),
  enableMessaging: core.serialization.property(
    'enable_messaging',
    core.serialization.boolean().optional(),
  ),
  enableAudioMessageResponse: core.serialization.property(
    'enable_audio_message_response',
    core.serialization.boolean().optional(),
  ),
  enableTypingIndicator: core.serialization.property(
    'enable_typing_indicator',
    core.serialization.boolean().optional(),
  ),
  assignedAgentName: core.serialization.property(
    'assigned_agent_name',
    core.serialization.string().optional(),
  ),
  isTokenExpired: core.serialization.property(
    'is_token_expired',
    core.serialization.boolean().optional(),
  ),
});
export const getWhatsAppAccountResponseResponse = getWhatsAppAccountResponse;
export const getWhatsAppAccountResponseRequest = getWhatsAppAccountResponse;
