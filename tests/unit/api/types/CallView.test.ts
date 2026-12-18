import { describe, it, expect } from '@jest/globals';
import { callView, callViewRequest, callViewResponse } from '../../../../src/api/types/CallView';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CallView', () => {
  it('round-trips fully populated', () => {
    const value = {
      intentId: 'test-value',
      leadId: 'test-value',
      intentType: 'initial',
      coldAttempt: 1,
      status: 'queued',
      phoneNumber: 'test-value',
      scheduledTimeUnix: 1,
      conversationId: 'test-value',
      outcome: 'pending',
      callResult: 'answered',
      outcomeAtUnix: 1,
      decisionDisposition: 'completed',
      collectedDynamicVariables: { key: {} },
      delivery: {
        status: 'pending',
        stage: 'queued',
        sentAtUnix: 1,
        deliveredAtUnix: 1,
        readAtUnix: 1,
        repliedAtUnix: 1,
        failedAtUnix: 1,
        errorMessage: 'test-value',
      },
    } as never;
    const wire = callViewRequest.jsonOrThrow(value);
    const roundTripped = callViewResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit collectedDynamicVariables', () => {
    const value = {
      intentId: 'test-value',
      leadId: 'test-value',
      intentType: 'initial',
      coldAttempt: 1,
      status: 'queued',
      phoneNumber: 'test-value',
      scheduledTimeUnix: 1,
      conversationId: 'test-value',
      outcome: 'pending',
      callResult: 'answered',
      outcomeAtUnix: 1,
      decisionDisposition: 'completed',
      delivery: {
        status: 'pending',
        stage: 'queued',
        sentAtUnix: 1,
        deliveredAtUnix: 1,
        readAtUnix: 1,
        repliedAtUnix: 1,
        failedAtUnix: 1,
        errorMessage: 'test-value',
      },
    } as never;
    const wire = callViewRequest.jsonOrThrow(value);
    const roundTripped = callViewResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit delivery', () => {
    const value = {
      intentId: 'test-value',
      leadId: 'test-value',
      intentType: 'initial',
      coldAttempt: 1,
      status: 'queued',
      phoneNumber: 'test-value',
      scheduledTimeUnix: 1,
      conversationId: 'test-value',
      outcome: 'pending',
      callResult: 'answered',
      outcomeAtUnix: 1,
      decisionDisposition: 'completed',
      collectedDynamicVariables: { key: {} },
    } as never;
    const wire = callViewRequest.jsonOrThrow(value);
    const roundTripped = callViewResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string intentId', () => {
    const value = {
      intentId: 42,
      leadId: 'test-value',
      intentType: 'initial',
      coldAttempt: 1,
      status: 'queued',
      phoneNumber: 'test-value',
      scheduledTimeUnix: 1,
      conversationId: 'test-value',
      outcome: 'pending',
      callResult: 'answered',
      outcomeAtUnix: 1,
      decisionDisposition: 'completed',
      collectedDynamicVariables: { key: {} },
      delivery: {
        status: 'pending',
        stage: 'queued',
        sentAtUnix: 1,
        deliveredAtUnix: 1,
        readAtUnix: 1,
        repliedAtUnix: 1,
        failedAtUnix: 1,
        errorMessage: 'test-value',
      },
    } as unknown;
    expect(() => callViewRequest.jsonOrThrow(value)).toThrow();
  });
});
