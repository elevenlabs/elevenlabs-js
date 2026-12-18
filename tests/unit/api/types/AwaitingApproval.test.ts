import { describe, it, expect } from '@jest/globals';
import {
  awaitingApproval,
  awaitingApprovalRequest,
  awaitingApprovalResponse,
} from '../../../../src/api/types/AwaitingApproval';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AwaitingApproval', () => {
  it('round-trips fully populated', () => {
    const value = {
      serviceId: 'test-value',
      toolCallId: 'test-value',
      toolName: 'test-value',
      toolDescription: 'test-value',
      parameters: { key: {} },
      timestamp: 'test-value',
      state: 'awaiting_approval',
      approvalTimeoutSecs: 1,
    } as never;
    const wire = awaitingApprovalRequest.jsonOrThrow(value);
    const roundTripped = awaitingApprovalResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolDescription', () => {
    const value = {
      serviceId: 'test-value',
      toolCallId: 'test-value',
      toolName: 'test-value',
      parameters: { key: {} },
      timestamp: 'test-value',
      state: 'awaiting_approval',
      approvalTimeoutSecs: 1,
    } as never;
    const wire = awaitingApprovalRequest.jsonOrThrow(value);
    const roundTripped = awaitingApprovalResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit timestamp', () => {
    const value = {
      serviceId: 'test-value',
      toolCallId: 'test-value',
      toolName: 'test-value',
      toolDescription: 'test-value',
      parameters: { key: {} },
      state: 'awaiting_approval',
      approvalTimeoutSecs: 1,
    } as never;
    const wire = awaitingApprovalRequest.jsonOrThrow(value);
    const roundTripped = awaitingApprovalResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit approvalTimeoutSecs', () => {
    const value = {
      serviceId: 'test-value',
      toolCallId: 'test-value',
      toolName: 'test-value',
      toolDescription: 'test-value',
      parameters: { key: {} },
      timestamp: 'test-value',
      state: 'awaiting_approval',
    } as never;
    const wire = awaitingApprovalRequest.jsonOrThrow(value);
    const roundTripped = awaitingApprovalResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string serviceId', () => {
    const value = {
      serviceId: 42,
      toolCallId: 'test-value',
      toolName: 'test-value',
      toolDescription: 'test-value',
      parameters: { key: {} },
      timestamp: 'test-value',
      state: 'awaiting_approval',
      approvalTimeoutSecs: 1,
    } as unknown;
    expect(() => awaitingApprovalRequest.jsonOrThrow(value)).toThrow();
  });
});
