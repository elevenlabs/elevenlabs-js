import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPostRequest,
  bodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPostResponse,
} from '../../../../../../api/resources/agents/resources/whatsapp/types/BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPost';
import type { ConversationInitiationClientDataRequestInput } from '../../../../../types/ConversationInitiationClientDataRequestInput';

export const BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPost: core.serialization.Schema<
  BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPost.Raw,
  ElevenLabs.agents.whatsapp.BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPost
> = bodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPostResponse;

export declare namespace BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPost {
  export interface Raw {
    whatsapp_phone_number_id: string;
    whatsapp_user_id: string;
    whatsapp_call_permission_request_template_name: string;
    whatsapp_call_permission_request_template_language_code: string;
    agent_id: string;
    conversation_initiation_client_data?: ConversationInitiationClientDataRequestInput.Raw | null;
  }
}
