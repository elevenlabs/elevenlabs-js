import { describe, it, expect } from '@jest/globals';
import {
  bodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePost,
  bodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostRequest,
  bodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostResponse,
} from '../../../../../../../../src/api/resources/agents/resources/whatsapp/types/BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePost', () => {
  it('round-trips fully populated', () => {
    const value = {
      whatsappPhoneNumberId: 'test-value',
      whatsappUserId: 'test-value',
      templateName: 'test-value',
      templateLanguageCode: 'test-value',
      templateParams: [
        {
          parameters: [{ parameterName: 'test-value', text: 'test-value', type: 'text' }],
          type: 'header',
        },
      ],
      agentId: 'test-value',
      conversationInitiationClientData: {
        conversationConfigOverride: {},
        customLlmExtraBody: { key: {} },
        userId: 'test-value',
        sourceInfo: { version: 'test-value' },
        branchId: 'test-value',
        environment: 'test-value',
        startingWorkflowNodeId: 'test-value',
        procedureIds: ['test-value'],
        startProcedureIds: ['test-value'],
        dynamicVariables: { key: {} },
      },
    } as never;
    const wire =
      bodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit conversationInitiationClientData', () => {
    const value = {
      whatsappPhoneNumberId: 'test-value',
      whatsappUserId: 'test-value',
      templateName: 'test-value',
      templateLanguageCode: 'test-value',
      templateParams: [
        {
          parameters: [{ parameterName: 'test-value', text: 'test-value', type: 'text' }],
          type: 'header',
        },
      ],
      agentId: 'test-value',
    } as never;
    const wire =
      bodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string whatsappPhoneNumberId', () => {
    const value = {
      whatsappPhoneNumberId: 42,
      whatsappUserId: 'test-value',
      templateName: 'test-value',
      templateLanguageCode: 'test-value',
      templateParams: [
        {
          parameters: [{ parameterName: 'test-value', text: 'test-value', type: 'text' }],
          type: 'header',
        },
      ],
      agentId: 'test-value',
      conversationInitiationClientData: {
        conversationConfigOverride: {},
        customLlmExtraBody: { key: {} },
        userId: 'test-value',
        sourceInfo: { version: 'test-value' },
        branchId: 'test-value',
        environment: 'test-value',
        startingWorkflowNodeId: 'test-value',
        procedureIds: ['test-value'],
        startProcedureIds: ['test-value'],
        dynamicVariables: { key: {} },
      },
    } as unknown;
    expect(() =>
      bodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostRequest.jsonOrThrow(
        value,
      ),
    ).toThrow();
  });
});
