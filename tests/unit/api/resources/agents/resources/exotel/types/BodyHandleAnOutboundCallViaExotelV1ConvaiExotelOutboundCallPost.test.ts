import { describe, it, expect } from '@jest/globals';
import {
  bodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPost,
  bodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPostRequest,
  bodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPostResponse,
} from '../../../../../../../../src/api/resources/agents/resources/exotel/types/BodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      agentId: 'test-value',
      agentPhoneNumberId: 'test-value',
      toNumber: 'test-value',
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
      telephonyCallConfig: {
        ringingTimeoutSecs: 1,
        twilioCallRecordingEnabled: true,
        twilioMachineDetection: {},
      },
    } as never;
    const wire =
      bodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit conversationInitiationClientData', () => {
    const value = {
      agentId: 'test-value',
      agentPhoneNumberId: 'test-value',
      toNumber: 'test-value',
      telephonyCallConfig: {
        ringingTimeoutSecs: 1,
        twilioCallRecordingEnabled: true,
        twilioMachineDetection: {},
      },
    } as never;
    const wire =
      bodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit telephonyCallConfig', () => {
    const value = {
      agentId: 'test-value',
      agentPhoneNumberId: 'test-value',
      toNumber: 'test-value',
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
      bodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string agentId', () => {
    const value = {
      agentId: 42,
      agentPhoneNumberId: 'test-value',
      toNumber: 'test-value',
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
      telephonyCallConfig: {
        ringingTimeoutSecs: 1,
        twilioCallRecordingEnabled: true,
        twilioMachineDetection: {},
      },
    } as unknown;
    expect(() =>
      bodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPostRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
