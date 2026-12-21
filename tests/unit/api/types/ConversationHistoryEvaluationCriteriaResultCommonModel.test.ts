import { describe, it, expect } from '@jest/globals';
import {
  conversationHistoryEvaluationCriteriaResultCommonModel,
  conversationHistoryEvaluationCriteriaResultCommonModelRequest,
  conversationHistoryEvaluationCriteriaResultCommonModelResponse,
} from '../../../../src/api/types/ConversationHistoryEvaluationCriteriaResultCommonModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationHistoryEvaluationCriteriaResultCommonModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      criteriaId: 'test-value',
      name: 'test-value',
      result: 'success',
      rationale: 'test-value',
      scoringMode: 'binary',
      score: 1,
      maxScore: 1,
    } as never;
    const wire = conversationHistoryEvaluationCriteriaResultCommonModelRequest.jsonOrThrow(value);
    const roundTripped =
      conversationHistoryEvaluationCriteriaResultCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit name', () => {
    const value = {
      criteriaId: 'test-value',
      result: 'success',
      rationale: 'test-value',
      scoringMode: 'binary',
      score: 1,
      maxScore: 1,
    } as never;
    const wire = conversationHistoryEvaluationCriteriaResultCommonModelRequest.jsonOrThrow(value);
    const roundTripped =
      conversationHistoryEvaluationCriteriaResultCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit scoringMode', () => {
    const value = {
      criteriaId: 'test-value',
      name: 'test-value',
      result: 'success',
      rationale: 'test-value',
      score: 1,
      maxScore: 1,
    } as never;
    const wire = conversationHistoryEvaluationCriteriaResultCommonModelRequest.jsonOrThrow(value);
    const roundTripped =
      conversationHistoryEvaluationCriteriaResultCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit score', () => {
    const value = {
      criteriaId: 'test-value',
      name: 'test-value',
      result: 'success',
      rationale: 'test-value',
      scoringMode: 'binary',
      maxScore: 1,
    } as never;
    const wire = conversationHistoryEvaluationCriteriaResultCommonModelRequest.jsonOrThrow(value);
    const roundTripped =
      conversationHistoryEvaluationCriteriaResultCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxScore', () => {
    const value = {
      criteriaId: 'test-value',
      name: 'test-value',
      result: 'success',
      rationale: 'test-value',
      scoringMode: 'binary',
      score: 1,
    } as never;
    const wire = conversationHistoryEvaluationCriteriaResultCommonModelRequest.jsonOrThrow(value);
    const roundTripped =
      conversationHistoryEvaluationCriteriaResultCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string criteriaId', () => {
    const value = {
      criteriaId: 42,
      name: 'test-value',
      result: 'success',
      rationale: 'test-value',
      scoringMode: 'binary',
      score: 1,
      maxScore: 1,
    } as unknown;
    expect(() =>
      conversationHistoryEvaluationCriteriaResultCommonModelRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
