import { describe, it, expect } from '@jest/globals';
import {
  bodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItem,
  outboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItemRequest,
  messageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItemResponse,
} from '../../../../../../../../src/api/resources/agents/resources/whatsapp/types/BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItem', () => {
  it('accepts branch: WhatsAppTemplateHeaderComponentParams', () => {
    const value = {
      parameters: [{ parameterName: 'test-value', text: 'test-value', type: 'text' }],
      type: 'header',
    } as never;
    expect(() =>
      messageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItemResponse.parseOrThrow(
        outboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItemRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WhatsAppTemplateBodyComponentParams', () => {
    const value = {
      parameters: [{ parameterName: 'test-value', text: 'test-value' }],
      type: 'body',
    } as never;
    expect(() =>
      messageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItemResponse.parseOrThrow(
        outboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItemRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WhatsAppTemplateButtonComponentParams', () => {
    const value = {
      parameters: [{ parameterName: 'test-value', text: 'test-value' }],
      index: 1,
      subType: 'test-value',
      type: 'button',
    } as never;
    expect(() =>
      messageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItemResponse.parseOrThrow(
        outboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItemRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
});
