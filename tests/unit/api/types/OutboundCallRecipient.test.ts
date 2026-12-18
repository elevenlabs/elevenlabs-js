import { describe, it, expect } from '@jest/globals';
import {
  outboundCallRecipient,
  outboundCallRecipientRequest,
  outboundCallRecipientResponse,
} from '../../../../src/api/types/OutboundCallRecipient';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('OutboundCallRecipient', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      phoneNumber: 'test-value',
      whatsappUserId: 'test-value',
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
    const wire = outboundCallRecipientRequest.jsonOrThrow(value);
    const roundTripped = outboundCallRecipientResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit id', () => {
    const value = {
      phoneNumber: 'test-value',
      whatsappUserId: 'test-value',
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
    const wire = outboundCallRecipientRequest.jsonOrThrow(value);
    const roundTripped = outboundCallRecipientResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit phoneNumber', () => {
    const value = {
      id: 'test-value',
      whatsappUserId: 'test-value',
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
    const wire = outboundCallRecipientRequest.jsonOrThrow(value);
    const roundTripped = outboundCallRecipientResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit whatsappUserId', () => {
    const value = {
      id: 'test-value',
      phoneNumber: 'test-value',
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
    const wire = outboundCallRecipientRequest.jsonOrThrow(value);
    const roundTripped = outboundCallRecipientResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit conversationInitiationClientData', () => {
    const value = {
      id: 'test-value',
      phoneNumber: 'test-value',
      whatsappUserId: 'test-value',
    } as never;
    const wire = outboundCallRecipientRequest.jsonOrThrow(value);
    const roundTripped = outboundCallRecipientResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
