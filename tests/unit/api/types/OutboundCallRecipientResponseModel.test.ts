import { describe, it, expect } from '@jest/globals';
import {
  outboundCallRecipientResponseModel,
  outboundCallRecipientResponseModelRequest,
  outboundCallRecipientResponseModelResponse,
} from '../../../../src/api/types/OutboundCallRecipientResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('OutboundCallRecipientResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      phoneNumber: 'test-value',
      whatsappUserId: 'test-value',
      status: 'pending',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      conversationId: 'test-value',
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
        toolMockConfig: { mockedToolNames: ['test-value'] },
        toolMockOverrides: { key: [{ mockResult: 'test-value', isError: true }] },
      },
    } as never;
    const wire = outboundCallRecipientResponseModelRequest.jsonOrThrow(value);
    const roundTripped = outboundCallRecipientResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit phoneNumber', () => {
    const value = {
      id: 'test-value',
      whatsappUserId: 'test-value',
      status: 'pending',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      conversationId: 'test-value',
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
        toolMockConfig: { mockedToolNames: ['test-value'] },
        toolMockOverrides: { key: [{ mockResult: 'test-value', isError: true }] },
      },
    } as never;
    const wire = outboundCallRecipientResponseModelRequest.jsonOrThrow(value);
    const roundTripped = outboundCallRecipientResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit whatsappUserId', () => {
    const value = {
      id: 'test-value',
      phoneNumber: 'test-value',
      status: 'pending',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      conversationId: 'test-value',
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
        toolMockConfig: { mockedToolNames: ['test-value'] },
        toolMockOverrides: { key: [{ mockResult: 'test-value', isError: true }] },
      },
    } as never;
    const wire = outboundCallRecipientResponseModelRequest.jsonOrThrow(value);
    const roundTripped = outboundCallRecipientResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit conversationInitiationClientData', () => {
    const value = {
      id: 'test-value',
      phoneNumber: 'test-value',
      whatsappUserId: 'test-value',
      status: 'pending',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      conversationId: 'test-value',
    } as never;
    const wire = outboundCallRecipientResponseModelRequest.jsonOrThrow(value);
    const roundTripped = outboundCallRecipientResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
      phoneNumber: 'test-value',
      whatsappUserId: 'test-value',
      status: 'pending',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      conversationId: 'test-value',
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
        toolMockConfig: { mockedToolNames: ['test-value'] },
        toolMockOverrides: { key: [{ mockResult: 'test-value', isError: true }] },
      },
    } as unknown;
    expect(() => outboundCallRecipientResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
