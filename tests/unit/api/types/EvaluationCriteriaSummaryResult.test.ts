import { describe, it, expect } from '@jest/globals';
import {
  evaluationCriteriaSummaryResult,
  evaluationCriteriaSummaryResultRequest,
  evaluationCriteriaSummaryResultResponse,
} from '../../../../src/api/types/EvaluationCriteriaSummaryResult';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('EvaluationCriteriaSummaryResult', () => {
  it('round-trips fully populated', () => {
    const value = { result: 'success', score: 1, maxScore: 1 } as never;
    const wire = evaluationCriteriaSummaryResultRequest.jsonOrThrow(value);
    const roundTripped = evaluationCriteriaSummaryResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit score', () => {
    const value = { result: 'success', maxScore: 1 } as never;
    const wire = evaluationCriteriaSummaryResultRequest.jsonOrThrow(value);
    const roundTripped = evaluationCriteriaSummaryResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxScore', () => {
    const value = { result: 'success', score: 1 } as never;
    const wire = evaluationCriteriaSummaryResultRequest.jsonOrThrow(value);
    const roundTripped = evaluationCriteriaSummaryResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
