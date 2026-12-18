import { describe, it, expect } from '@jest/globals';
import {
  bodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPost,
  bodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPostRequest,
  bodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPostResponse,
} from '../../../../../../../../src/api/resources/agents/resources/whatsapp/types/BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      whatsappPhoneNumberId: 'test-value',
      whatsappUserId: 'test-value',
      whatsappCallPermissionRequestTemplateName: 'test-value',
      whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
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
      bodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit conversationInitiationClientData', () => {
    const value = {
      whatsappPhoneNumberId: 'test-value',
      whatsappUserId: 'test-value',
      whatsappCallPermissionRequestTemplateName: 'test-value',
      whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
      agentId: 'test-value',
    } as never;
    const wire =
      bodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string whatsappPhoneNumberId', () => {
    const value = {
      whatsappPhoneNumberId: 42,
      whatsappUserId: 'test-value',
      whatsappCallPermissionRequestTemplateName: 'test-value',
      whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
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
      bodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPostRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
