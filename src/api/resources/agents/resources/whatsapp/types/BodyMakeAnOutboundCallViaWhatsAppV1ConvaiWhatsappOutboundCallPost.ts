import * as core from '../../../../../../core';
import {
  ConversationInitiationClientDataRequestInput,
  conversationInitiationClientDataRequestInput,
} from '../../../../../types/ConversationInitiationClientDataRequestInput';

export interface BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPost {
  whatsappPhoneNumberId: string;
  whatsappUserId: string;
  whatsappCallPermissionRequestTemplateName: string;
  whatsappCallPermissionRequestTemplateLanguageCode: string;
  agentId: string;
  conversationInitiationClientData?: ConversationInitiationClientDataRequestInput;
}
/**
 * zurg schema for the BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPost: core.serialization.Schema<
  any,
  BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPost
> = core.serialization.object({
  whatsappPhoneNumberId: core.serialization.property(
    'whatsapp_phone_number_id',
    core.serialization.string(),
  ),
  whatsappUserId: core.serialization.property('whatsapp_user_id', core.serialization.string()),
  whatsappCallPermissionRequestTemplateName: core.serialization.property(
    'whatsapp_call_permission_request_template_name',
    core.serialization.string(),
  ),
  whatsappCallPermissionRequestTemplateLanguageCode: core.serialization.property(
    'whatsapp_call_permission_request_template_language_code',
    core.serialization.string(),
  ),
  agentId: core.serialization.property('agent_id', core.serialization.string()),
  conversationInitiationClientData: core.serialization.property(
    'conversation_initiation_client_data',
    core.serialization.lazy(() => conversationInitiationClientDataRequestInput).optional(),
  ),
});
export const bodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPostResponse =
  bodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPost;
export const bodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPostRequest =
  bodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPost;
