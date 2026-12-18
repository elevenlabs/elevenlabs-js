import { describe, it, expect } from '@jest/globals';
import {
  exactParameterEvaluationStrategy,
  exactParameterEvaluationStrategyRequest,
  exactParameterEvaluationStrategyResponse,
} from '../../../../src/api/types/ExactParameterEvaluationStrategy';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ExactParameterEvaluationStrategy', () => {
  it('round-trips fully populated', () => {
    const value = { expectedValue: 'test-value' } as never;
    const wire = exactParameterEvaluationStrategyRequest.jsonOrThrow(value);
    const roundTripped = exactParameterEvaluationStrategyResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string expectedValue', () => {
    const value = { expectedValue: 42 } as unknown;
    expect(() => exactParameterEvaluationStrategyRequest.jsonOrThrow(value)).toThrow();
  });
});
