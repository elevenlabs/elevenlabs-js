import * as core from '../../../../../../core';
import {
  BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItem,
  bodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItem,
} from './BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItem';
import {
  ConversationInitiationClientDataRequestInput,
  conversationInitiationClientDataRequestInput,
} from '../../../../../types/ConversationInitiationClientDataRequestInput';

export interface BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePost {
  whatsappPhoneNumberId: string;
  whatsappUserId: string;
  templateName: string;
  templateLanguageCode: string;
  templateParams: BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItem[];
  agentId: string;
  conversationInitiationClientData?: ConversationInitiationClientDataRequestInput;
}
/**
 * zurg schema for the BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePost: core.serialization.Schema<
  any,
  BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePost
> = core.serialization.object({
  whatsappPhoneNumberId: core.serialization.property(
    'whatsapp_phone_number_id',
    core.serialization.string(),
  ),
  whatsappUserId: core.serialization.property('whatsapp_user_id', core.serialization.string()),
  templateName: core.serialization.property('template_name', core.serialization.string()),
  templateLanguageCode: core.serialization.property(
    'template_language_code',
    core.serialization.string(),
  ),
  templateParams: core.serialization.property(
    'template_params',
    core.serialization.list(
      core.serialization.lazy(
        () =>
          bodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItem,
      ),
    ),
  ),
  agentId: core.serialization.property('agent_id', core.serialization.string()),
  conversationInitiationClientData: core.serialization.property(
    'conversation_initiation_client_data',
    core.serialization.lazy(() => conversationInitiationClientDataRequestInput).optional(),
  ),
});
export const bodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostResponse =
  bodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePost;
export const bodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostRequest =
  bodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePost;
