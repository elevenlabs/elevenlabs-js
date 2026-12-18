import { describe, it, expect } from '@jest/globals';
import {
  frustratedConversationRef,
  frustratedConversationRefRequest,
  frustratedConversationRefResponse,
} from '../../../../src/api/types/FrustratedConversationRef';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('FrustratedConversationRef', () => {
  it('round-trips fully populated', () => {
    const value = {
      conversationId: 'test-value',
      agentId: 'test-value',
      startTimeUnixSecs: 1,
      overallLabel: 'positive',
      overallSentimentScore: 1,
      overallFrustrationScore: 1,
    } as never;
    const wire = frustratedConversationRefRequest.jsonOrThrow(value);
    const roundTripped = frustratedConversationRefResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string conversationId', () => {
    const value = {
      conversationId: 42,
      agentId: 'test-value',
      startTimeUnixSecs: 1,
      overallLabel: 'positive',
      overallSentimentScore: 1,
      overallFrustrationScore: 1,
    } as unknown;
    expect(() => frustratedConversationRefRequest.jsonOrThrow(value)).toThrow();
  });
});
