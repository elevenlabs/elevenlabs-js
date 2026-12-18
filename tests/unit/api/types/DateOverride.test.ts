import { describe, it, expect } from '@jest/globals';
import {
  dateOverride,
  dateOverrideRequest,
  dateOverrideResponse,
} from '../../../../src/api/types/DateOverride';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('DateOverride', () => {
  it('round-trips fully populated', () => {
    const value = {
      startDate: 'test-value',
      endDate: 'test-value',
      intervals: [{ start: 'test-value', end: 'test-value' }],
      name: 'test-value',
    } as never;
    const wire = dateOverrideRequest.jsonOrThrow(value);
    const roundTripped = dateOverrideResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit intervals', () => {
    const value = { startDate: 'test-value', endDate: 'test-value', name: 'test-value' } as never;
    const wire = dateOverrideRequest.jsonOrThrow(value);
    const roundTripped = dateOverrideResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit name', () => {
    const value = {
      startDate: 'test-value',
      endDate: 'test-value',
      intervals: [{ start: 'test-value', end: 'test-value' }],
    } as never;
    const wire = dateOverrideRequest.jsonOrThrow(value);
    const roundTripped = dateOverrideResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string startDate', () => {
    const value = {
      startDate: 42,
      endDate: 'test-value',
      intervals: [{ start: 'test-value', end: 'test-value' }],
      name: 'test-value',
    } as unknown;
    expect(() => dateOverrideRequest.jsonOrThrow(value)).toThrow();
  });
});
