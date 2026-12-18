import { describe, it, expect } from '@jest/globals';
import {
  userEvaluationAnalysisItemScoring,
  userEvaluationAnalysisItemScoringRequest,
  userEvaluationAnalysisItemScoringResponse,
} from '../../../../src/api/types/UserEvaluationAnalysisItemScoring';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UserEvaluationAnalysisItemScoring', () => {
  it('accepts branch: BinaryScoring', () => {
    const value = { mode: 'binary' } as never;
    expect(() =>
      userEvaluationAnalysisItemScoringResponse.parseOrThrow(
        userEvaluationAnalysisItemScoringRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: NumericUniformScoring', () => {
    const value = { maxScore: 1, instructions: 'test-value', mode: 'numeric_uniform' } as never;
    expect(() =>
      userEvaluationAnalysisItemScoringResponse.parseOrThrow(
        userEvaluationAnalysisItemScoringRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
