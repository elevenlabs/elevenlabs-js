import { describe, it, expect } from '@jest/globals';
import {
  topicEvaluationCriteriaAggregate,
  topicEvaluationCriteriaAggregateRequest,
  topicEvaluationCriteriaAggregateResponse,
} from '../../../../src/api/types/TopicEvaluationCriteriaAggregate';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TopicEvaluationCriteriaAggregate', () => {
  it('round-trips fully populated', () => {
    const value = {
      criteriaId: 'test-value',
      successCount: 1,
      failureCount: 1,
      unknownCount: 1,
    } as never;
    const wire = topicEvaluationCriteriaAggregateRequest.jsonOrThrow(value);
    const roundTripped = topicEvaluationCriteriaAggregateResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit successCount', () => {
    const value = { criteriaId: 'test-value', failureCount: 1, unknownCount: 1 } as never;
    const wire = topicEvaluationCriteriaAggregateRequest.jsonOrThrow(value);
    const roundTripped = topicEvaluationCriteriaAggregateResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit failureCount', () => {
    const value = { criteriaId: 'test-value', successCount: 1, unknownCount: 1 } as never;
    const wire = topicEvaluationCriteriaAggregateRequest.jsonOrThrow(value);
    const roundTripped = topicEvaluationCriteriaAggregateResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit unknownCount', () => {
    const value = { criteriaId: 'test-value', successCount: 1, failureCount: 1 } as never;
    const wire = topicEvaluationCriteriaAggregateRequest.jsonOrThrow(value);
    const roundTripped = topicEvaluationCriteriaAggregateResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string criteriaId', () => {
    const value = { criteriaId: 42, successCount: 1, failureCount: 1, unknownCount: 1 } as unknown;
    expect(() => topicEvaluationCriteriaAggregateRequest.jsonOrThrow(value)).toThrow();
  });
});
