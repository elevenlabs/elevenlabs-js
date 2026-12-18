import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  messageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItemResponse,
  outboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItemRequest,
} from '../../../../../../api/resources/agents/resources/whatsapp/types/BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItem';
import type { WhatsAppTemplateBodyComponentParams as _WhatsAppTemplateBodyComponentParams } from '../../../../../types/WhatsAppTemplateBodyComponentParams';
import type { WhatsAppTemplateButtonComponentParams as _WhatsAppTemplateButtonComponentParams } from '../../../../../types/WhatsAppTemplateButtonComponentParams';
import type { WhatsAppTemplateHeaderComponentParams as _WhatsAppTemplateHeaderComponentParams } from '../../../../../types/WhatsAppTemplateHeaderComponentParams';

export const BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItem: core.serialization.Schema<
  BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItem.Raw,
  ElevenLabs.agents.whatsapp.BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItem
> = messageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItemResponse;

export declare namespace BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItem {
  export type Raw =
    | BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItem.Header
    | BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItem.Body
    | BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItem.Button;

  export interface Header extends _WhatsAppTemplateHeaderComponentParams.Raw {
    type: 'header';
  }
  export interface Body extends _WhatsAppTemplateBodyComponentParams.Raw {
    type: 'body';
  }
  export interface Button extends _WhatsAppTemplateButtonComponentParams.Raw {
    type: 'button';
  }
}
