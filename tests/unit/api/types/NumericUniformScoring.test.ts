import { describe, it, expect } from '@jest/globals';
import {
  numericUniformScoring,
  numericUniformScoringRequest,
  numericUniformScoringResponse,
} from '../../../../src/api/types/NumericUniformScoring';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('NumericUniformScoring', () => {
  it('round-trips fully populated', () => {
    const value = { maxScore: 1, instructions: 'test-value' } as never;
    const wire = numericUniformScoringRequest.jsonOrThrow(value);
    const roundTripped = numericUniformScoringResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit instructions', () => {
    const value = { maxScore: 1 } as never;
    const wire = numericUniformScoringRequest.jsonOrThrow(value);
    const roundTripped = numericUniformScoringResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric maxScore', () => {
    const value = { maxScore: 'not-a-number', instructions: 'test-value' } as unknown;
    expect(() => numericUniformScoringRequest.jsonOrThrow(value)).toThrow();
  });
});
