import { describe, it, expect } from '@jest/globals';
import {
  bodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPost,
  bodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPostRequest,
  bodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPostResponse,
} from '../../../../../../../../src/api/resources/agents/resources/sipTrunk/types/BodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPost', () => {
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
      async: true,
    } as never;
    const wire =
      bodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPostResponse.parseOrThrow(
        wire,
      );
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
      async: true,
    } as never;
    const wire =
      bodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPostResponse.parseOrThrow(
        wire,
      );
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
      async: true,
    } as never;
    const wire =
      bodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit async', () => {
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
      bodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPostResponse.parseOrThrow(
        wire,
      );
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
      async: true,
    } as unknown;
    expect(() =>
      bodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPostRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
