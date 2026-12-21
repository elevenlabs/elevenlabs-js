import { describe, it, expect } from '@jest/globals';
import {
  conversationTurnMetrics,
  conversationTurnMetricsRequest,
  conversationTurnMetricsResponse,
} from '../../../../src/api/types/ConversationTurnMetrics';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationTurnMetrics', () => {
  it('round-trips fully populated', () => {
    const value = {
      metrics: { key: { elapsedTime: 1 } },
      convaiAsrProvider: 'test-value',
      convaiTtsModel: 'test-value',
      convaiTtsCascade: 'test-value',
      voiceId: 'test-value',
      language: 'test-value',
    } as never;
    const wire = conversationTurnMetricsRequest.jsonOrThrow(value);
    const roundTripped = conversationTurnMetricsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit metrics', () => {
    const value = {
      convaiAsrProvider: 'test-value',
      convaiTtsModel: 'test-value',
      convaiTtsCascade: 'test-value',
      voiceId: 'test-value',
      language: 'test-value',
    } as never;
    const wire = conversationTurnMetricsRequest.jsonOrThrow(value);
    const roundTripped = conversationTurnMetricsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit convaiAsrProvider', () => {
    const value = {
      metrics: { key: { elapsedTime: 1 } },
      convaiTtsModel: 'test-value',
      convaiTtsCascade: 'test-value',
      voiceId: 'test-value',
      language: 'test-value',
    } as never;
    const wire = conversationTurnMetricsRequest.jsonOrThrow(value);
    const roundTripped = conversationTurnMetricsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit convaiTtsModel', () => {
    const value = {
      metrics: { key: { elapsedTime: 1 } },
      convaiAsrProvider: 'test-value',
      convaiTtsCascade: 'test-value',
      voiceId: 'test-value',
      language: 'test-value',
    } as never;
    const wire = conversationTurnMetricsRequest.jsonOrThrow(value);
    const roundTripped = conversationTurnMetricsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit convaiTtsCascade', () => {
    const value = {
      metrics: { key: { elapsedTime: 1 } },
      convaiAsrProvider: 'test-value',
      convaiTtsModel: 'test-value',
      voiceId: 'test-value',
      language: 'test-value',
    } as never;
    const wire = conversationTurnMetricsRequest.jsonOrThrow(value);
    const roundTripped = conversationTurnMetricsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit voiceId', () => {
    const value = {
      metrics: { key: { elapsedTime: 1 } },
      convaiAsrProvider: 'test-value',
      convaiTtsModel: 'test-value',
      convaiTtsCascade: 'test-value',
      language: 'test-value',
    } as never;
    const wire = conversationTurnMetricsRequest.jsonOrThrow(value);
    const roundTripped = conversationTurnMetricsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit language', () => {
    const value = {
      metrics: { key: { elapsedTime: 1 } },
      convaiAsrProvider: 'test-value',
      convaiTtsModel: 'test-value',
      convaiTtsCascade: 'test-value',
      voiceId: 'test-value',
    } as never;
    const wire = conversationTurnMetricsRequest.jsonOrThrow(value);
    const roundTripped = conversationTurnMetricsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
