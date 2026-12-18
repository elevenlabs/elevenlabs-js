import { describe, it, expect } from '@jest/globals';
import {
  topicMetricsAggregate,
  topicMetricsAggregateRequest,
  topicMetricsAggregateResponse,
} from '../../../../src/api/types/TopicMetricsAggregate';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TopicMetricsAggregate', () => {
  it('round-trips fully populated', () => {
    const value = {
      conversationCount: 1,
      sentiment: {
        sentiment: { count: 1, sum: 1, min: 1, max: 1 },
        frustration: { count: 1, sum: 1, min: 1, max: 1 },
        positiveCount: 1,
        neutralCount: 1,
        negativeCount: 1,
      },
      evaluationCriteria: [
        { criteriaId: 'test-value', successCount: 1, failureCount: 1, unknownCount: 1 },
      ],
    } as never;
    const wire = topicMetricsAggregateRequest.jsonOrThrow(value);
    const roundTripped = topicMetricsAggregateResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit conversationCount', () => {
    const value = {
      sentiment: {
        sentiment: { count: 1, sum: 1, min: 1, max: 1 },
        frustration: { count: 1, sum: 1, min: 1, max: 1 },
        positiveCount: 1,
        neutralCount: 1,
        negativeCount: 1,
      },
      evaluationCriteria: [
        { criteriaId: 'test-value', successCount: 1, failureCount: 1, unknownCount: 1 },
      ],
    } as never;
    const wire = topicMetricsAggregateRequest.jsonOrThrow(value);
    const roundTripped = topicMetricsAggregateResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sentiment', () => {
    const value = {
      conversationCount: 1,
      evaluationCriteria: [
        { criteriaId: 'test-value', successCount: 1, failureCount: 1, unknownCount: 1 },
      ],
    } as never;
    const wire = topicMetricsAggregateRequest.jsonOrThrow(value);
    const roundTripped = topicMetricsAggregateResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit evaluationCriteria', () => {
    const value = {
      conversationCount: 1,
      sentiment: {
        sentiment: { count: 1, sum: 1, min: 1, max: 1 },
        frustration: { count: 1, sum: 1, min: 1, max: 1 },
        positiveCount: 1,
        neutralCount: 1,
        negativeCount: 1,
      },
    } as never;
    const wire = topicMetricsAggregateRequest.jsonOrThrow(value);
    const roundTripped = topicMetricsAggregateResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
