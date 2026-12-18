import { describe, it, expect } from '@jest/globals';
import {
  regexParameterEvaluationStrategy,
  regexParameterEvaluationStrategyRequest,
  regexParameterEvaluationStrategyResponse,
} from '../../../../src/api/types/RegexParameterEvaluationStrategy';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('RegexParameterEvaluationStrategy', () => {
  it('round-trips fully populated', () => {
    const value = { pattern: 'test-value' } as never;
    const wire = regexParameterEvaluationStrategyRequest.jsonOrThrow(value);
    const roundTripped = regexParameterEvaluationStrategyResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string pattern', () => {
    const value = { pattern: 42 } as unknown;
    expect(() => regexParameterEvaluationStrategyRequest.jsonOrThrow(value)).toThrow();
  });
});
