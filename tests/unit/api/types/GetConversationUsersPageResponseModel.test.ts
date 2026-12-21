import { describe, it, expect } from '@jest/globals';
import {
  getConversationUsersPageResponseModel,
  getConversationUsersPageResponseModelRequest,
  getConversationUsersPageResponseModelResponse,
} from '../../../../src/api/types/GetConversationUsersPageResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetConversationUsersPageResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      users: [
        {
          userId: 'test-value',
          lastContactUnixSecs: 1,
          firstContactUnixSecs: 1,
          conversationCount: 1,
          lastContactAgentId: 'test-value',
          lastContactConversationId: 'test-value',
          lastContactAgentName: 'test-value',
          sentiment: {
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
          },
          mostFrustratedConversations: [
            {
              conversationId: 'test-value',
              agentId: 'test-value',
              startTimeUnixSecs: 1,
              overallLabel: 'positive',
              overallSentimentScore: 1,
              overallFrustrationScore: 1,
            },
          ],
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = getConversationUsersPageResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getConversationUsersPageResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextCursor', () => {
    const value = {
      users: [
        {
          userId: 'test-value',
          lastContactUnixSecs: 1,
          firstContactUnixSecs: 1,
          conversationCount: 1,
          lastContactAgentId: 'test-value',
          lastContactConversationId: 'test-value',
          lastContactAgentName: 'test-value',
          sentiment: {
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
          },
          mostFrustratedConversations: [
            {
              conversationId: 'test-value',
              agentId: 'test-value',
              startTimeUnixSecs: 1,
              overallLabel: 'positive',
              overallSentimentScore: 1,
              overallFrustrationScore: 1,
            },
          ],
        },
      ],
      hasMore: true,
    } as never;
    const wire = getConversationUsersPageResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getConversationUsersPageResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
