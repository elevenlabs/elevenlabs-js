import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostRequest,
  bodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostResponse,
} from '../../../../../../api/resources/agents/resources/whatsapp/types/BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePost';
import type { ConversationInitiationClientDataRequestInput } from '../../../../../types/ConversationInitiationClientDataRequestInput';
import type { BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItem } from './BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItem';

export const BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePost: core.serialization.Schema<
  BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePost.Raw,
  ElevenLabs.agents.whatsapp.BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePost
> = bodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostResponse;

export declare namespace BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePost {
  export interface Raw {
    whatsapp_phone_number_id: string;
    whatsapp_user_id: string;
    template_name: string;
    template_language_code: string;
    template_params: BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItem.Raw[];
    agent_id: string;
    conversation_initiation_client_data?: ConversationInitiationClientDataRequestInput.Raw | null;
  }
}
