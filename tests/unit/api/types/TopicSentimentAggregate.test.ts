import { describe, it, expect } from '@jest/globals';
import {
  topicSentimentAggregate,
  topicSentimentAggregateRequest,
  topicSentimentAggregateResponse,
} from '../../../../src/api/types/TopicSentimentAggregate';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TopicSentimentAggregate', () => {
  it('round-trips fully populated', () => {
    const value = {
      sentiment: { count: 1, sum: 1, min: 1, max: 1 },
      frustration: { count: 1, sum: 1, min: 1, max: 1 },
      positiveCount: 1,
      neutralCount: 1,
      negativeCount: 1,
    } as never;
    const wire = topicSentimentAggregateRequest.jsonOrThrow(value);
    const roundTripped = topicSentimentAggregateResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sentiment', () => {
    const value = {
      frustration: { count: 1, sum: 1, min: 1, max: 1 },
      positiveCount: 1,
      neutralCount: 1,
      negativeCount: 1,
    } as never;
    const wire = topicSentimentAggregateRequest.jsonOrThrow(value);
    const roundTripped = topicSentimentAggregateResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit frustration', () => {
    const value = {
      sentiment: { count: 1, sum: 1, min: 1, max: 1 },
      positiveCount: 1,
      neutralCount: 1,
      negativeCount: 1,
    } as never;
    const wire = topicSentimentAggregateRequest.jsonOrThrow(value);
    const roundTripped = topicSentimentAggregateResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit positiveCount', () => {
    const value = {
      sentiment: { count: 1, sum: 1, min: 1, max: 1 },
      frustration: { count: 1, sum: 1, min: 1, max: 1 },
      neutralCount: 1,
      negativeCount: 1,
    } as never;
    const wire = topicSentimentAggregateRequest.jsonOrThrow(value);
    const roundTripped = topicSentimentAggregateResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit neutralCount', () => {
    const value = {
      sentiment: { count: 1, sum: 1, min: 1, max: 1 },
      frustration: { count: 1, sum: 1, min: 1, max: 1 },
      positiveCount: 1,
      negativeCount: 1,
    } as never;
    const wire = topicSentimentAggregateRequest.jsonOrThrow(value);
    const roundTripped = topicSentimentAggregateResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit negativeCount', () => {
    const value = {
      sentiment: { count: 1, sum: 1, min: 1, max: 1 },
      frustration: { count: 1, sum: 1, min: 1, max: 1 },
      positiveCount: 1,
      neutralCount: 1,
    } as never;
    const wire = topicSentimentAggregateRequest.jsonOrThrow(value);
    const roundTripped = topicSentimentAggregateResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
