import { describe, it, expect } from '@jest/globals';
import {
  bodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPost,
  bodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPostRequest,
  bodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPostResponse,
} from '../../../../../../../../src/api/resources/agents/resources/twilio/types/BodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      agentId: 'test-value',
      fromNumber: 'test-value',
      toNumber: 'test-value',
      direction: 'inbound',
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
      bodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit direction', () => {
    const value = {
      agentId: 'test-value',
      fromNumber: 'test-value',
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
      bodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit conversationInitiationClientData', () => {
    const value = {
      agentId: 'test-value',
      fromNumber: 'test-value',
      toNumber: 'test-value',
      direction: 'inbound',
    } as never;
    const wire =
      bodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string agentId', () => {
    const value = {
      agentId: 42,
      fromNumber: 'test-value',
      toNumber: 'test-value',
      direction: 'inbound',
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
      bodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPostRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
