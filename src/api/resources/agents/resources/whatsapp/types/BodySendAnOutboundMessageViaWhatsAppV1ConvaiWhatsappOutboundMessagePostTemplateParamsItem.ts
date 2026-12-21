import * as core from '../../../../../../core';
import {
  WhatsAppTemplateHeaderComponentParams as _WhatsAppTemplateHeaderComponentParams,
  whatsAppTemplateHeaderComponentParams,
} from '../../../../../types/WhatsAppTemplateHeaderComponentParams';
import {
  WhatsAppTemplateBodyComponentParams as _WhatsAppTemplateBodyComponentParams,
  whatsAppTemplateBodyComponentParams,
} from '../../../../../types/WhatsAppTemplateBodyComponentParams';
import {
  WhatsAppTemplateButtonComponentParams as _WhatsAppTemplateButtonComponentParams,
  whatsAppTemplateButtonComponentParams,
} from '../../../../../types/WhatsAppTemplateButtonComponentParams';

export type BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItem =

    | BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItem.Header
    | BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItem.Body
    | BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItem.Button;

export namespace BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItem {
  export interface Header extends _WhatsAppTemplateHeaderComponentParams {
    type: 'header';
  }
  export interface Body extends _WhatsAppTemplateBodyComponentParams {
    type: 'body';
  }
  export interface Button extends _WhatsAppTemplateButtonComponentParams {
    type: 'button';
  }
}

export const bodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItem: core.serialization.Schema<
  any,
  BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  header: core.serialization.lazyObject(
    () =>
      whatsAppTemplateHeaderComponentParams as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  body: core.serialization.lazyObject(
    () =>
      whatsAppTemplateBodyComponentParams as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  button: core.serialization.lazyObject(
    () =>
      whatsAppTemplateButtonComponentParams as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const messageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItemResponse =
  bodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItem;
export const outboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItemRequest =
  bodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItem;
