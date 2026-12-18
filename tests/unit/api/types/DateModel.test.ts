import { describe, it, expect } from '@jest/globals';
import {
  dateModel,
  dateModelRequest,
  dateModelResponse,
} from '../../../../src/api/types/DateModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('DateModel', () => {
  it('round-trips fully populated', () => {
    const value = { year: 2026, month: 1, day: 1 } as never;
    const wire = dateModelRequest.jsonOrThrow(value);
    const roundTripped = dateModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric year', () => {
    const value = { year: 'not-a-number', month: 1, day: 1 } as unknown;
    expect(() => dateModelRequest.jsonOrThrow(value)).toThrow();
  });
});
