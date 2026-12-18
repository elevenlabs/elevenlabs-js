import { describe, it, expect } from '@jest/globals';
import {
  sentimentAggregate,
  sentimentAggregateRequest,
  sentimentAggregateResponse,
} from '../../../../src/api/types/SentimentAggregate';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SentimentAggregate', () => {
  it('round-trips fully populated', () => {
    const value = {
      scoredConversationCount: 1,
      positiveCount: 1,
      neutralCount: 1,
      negativeCount: 1,
      averageSentimentScore: 1,
      averageFrustrationScore: 1,
      recentScoredConversationCount: 1,
      recentPositiveCount: 1,
      recentNeutralCount: 1,
      recentNegativeCount: 1,
      recentAverageSentimentScore: 1,
      recentAverageFrustrationScore: 1,
    } as never;
    const wire = sentimentAggregateRequest.jsonOrThrow(value);
    const roundTripped = sentimentAggregateResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric scoredConversationCount', () => {
    const value = {
      scoredConversationCount: 'not-a-number',
      positiveCount: 1,
      neutralCount: 1,
      negativeCount: 1,
      averageSentimentScore: 1,
      averageFrustrationScore: 1,
      recentScoredConversationCount: 1,
      recentPositiveCount: 1,
      recentNeutralCount: 1,
      recentNegativeCount: 1,
      recentAverageSentimentScore: 1,
      recentAverageFrustrationScore: 1,
    } as unknown;
    expect(() => sentimentAggregateRequest.jsonOrThrow(value)).toThrow();
  });
});
