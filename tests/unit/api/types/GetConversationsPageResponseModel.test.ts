import { describe, it, expect } from '@jest/globals';
import {
  getConversationsPageResponseModel,
  getConversationsPageResponseModelRequest,
  getConversationsPageResponseModelResponse,
} from '../../../../src/api/types/GetConversationsPageResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetConversationsPageResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      conversations: [
        {
          agentId: 'test-value',
          branchId: 'test-value',
          versionId: 'test-value',
          agentName: 'test-value',
          conversationId: 'test-value',
          startTimeUnixSecs: 1,
          callDurationSecs: 1,
          cost: 1,
          costFiat: 1,
          messageCount: 1,
          userMessageCount: 1,
          agentMessageCount: 1,
          status: 'initiated',
          terminationReason: 'test-value',
          callSuccessful: 'success',
          callSuccessScore: 1,
          transcriptSummary: 'test-value',
          callSummaryTitle: 'test-value',
          mainLanguage: 'test-value',
          conversationInitiationSource: 'unknown',
          toolNames: ['test-value'],
          direction: 'inbound',
          userPhoneNumber: 'test-value',
          agentPhoneNumber: 'test-value',
          rating: 1,
          sentimentAnalysis: {
            overallLabel: 'positive',
            overallSentimentScore: -1,
            overallFrustrationScore: 0,
            minUserSentimentScore: -1,
            maxUserFrustrationScore: 0,
            numScoredUserTurns: 0,
          },
          dataCollectionResults: { key: {} },
          evaluationCriteriaResults: { key: { result: 'success', score: 1, maxScore: 1 } },
          tagIds: ['test-value'],
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = getConversationsPageResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getConversationsPageResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextCursor', () => {
    const value = {
      conversations: [
        {
          agentId: 'test-value',
          branchId: 'test-value',
          versionId: 'test-value',
          agentName: 'test-value',
          conversationId: 'test-value',
          startTimeUnixSecs: 1,
          callDurationSecs: 1,
          cost: 1,
          costFiat: 1,
          messageCount: 1,
          userMessageCount: 1,
          agentMessageCount: 1,
          status: 'initiated',
          terminationReason: 'test-value',
          callSuccessful: 'success',
          callSuccessScore: 1,
          transcriptSummary: 'test-value',
          callSummaryTitle: 'test-value',
          mainLanguage: 'test-value',
          conversationInitiationSource: 'unknown',
          toolNames: ['test-value'],
          direction: 'inbound',
          userPhoneNumber: 'test-value',
          agentPhoneNumber: 'test-value',
          rating: 1,
          sentimentAnalysis: {
            overallLabel: 'positive',
            overallSentimentScore: -1,
            overallFrustrationScore: 0,
            minUserSentimentScore: -1,
            maxUserFrustrationScore: 0,
            numScoredUserTurns: 0,
          },
          dataCollectionResults: { key: {} },
          evaluationCriteriaResults: { key: { result: 'success', score: 1, maxScore: 1 } },
          tagIds: ['test-value'],
        },
      ],
      hasMore: true,
    } as never;
    const wire = getConversationsPageResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getConversationsPageResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
