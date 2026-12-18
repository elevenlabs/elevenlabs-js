import { describe, it, expect } from '@jest/globals';
import {
  bookingDetailRow,
  bookingDetailRowRequest,
  bookingDetailRowResponse,
} from '../../../../src/api/types/BookingDetailRow';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BookingDetailRow', () => {
  it('round-trips fully populated', () => {
    const value = {
      label: [{ value: 'test-value', type: 'text' }],
      value: [{ value: 'test-value', type: 'text' }],
    } as never;
    const wire = bookingDetailRowRequest.jsonOrThrow(value);
    const roundTripped = bookingDetailRowResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit label', () => {
    const value = { value: [{ value: 'test-value', type: 'text' }] } as never;
    const wire = bookingDetailRowRequest.jsonOrThrow(value);
    const roundTripped = bookingDetailRowResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit value', () => {
    const value = { label: [{ value: 'test-value', type: 'text' }] } as never;
    const wire = bookingDetailRowRequest.jsonOrThrow(value);
    const roundTripped = bookingDetailRowResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
