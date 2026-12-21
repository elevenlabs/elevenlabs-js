import { describe, it, expect } from '@jest/globals';
import { error_, errorRequest, errorResponse } from '../../../../src/api/types/Error_';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('Error_', () => {
  it('round-trips fully populated', () => {
    const value = {
      message: 'test-value',
      error: 'test-value',
      code: 1,
      param: 'test-value',
    } as never;
    const wire = errorRequest.jsonOrThrow(value);
    const roundTripped = errorResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit param', () => {
    const value = { message: 'test-value', error: 'test-value', code: 1 } as never;
    const wire = errorRequest.jsonOrThrow(value);
    const roundTripped = errorResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string message', () => {
    const value = { message: 42, error: 'test-value', code: 1, param: 'test-value' } as unknown;
    expect(() => errorRequest.jsonOrThrow(value)).toThrow();
  });
});
