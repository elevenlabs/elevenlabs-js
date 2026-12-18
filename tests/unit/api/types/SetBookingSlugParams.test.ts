import { describe, it, expect } from '@jest/globals';
import {
  setBookingSlugParams,
  setBookingSlugParamsRequest,
  setBookingSlugParamsResponse,
} from '../../../../src/api/types/SetBookingSlugParams';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SetBookingSlugParams', () => {
  it('round-trips fully populated', () => {
    const value = { smbToolType: 'set_booking_slug' } as never;
    const wire = setBookingSlugParamsRequest.jsonOrThrow(value);
    const roundTripped = setBookingSlugParamsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit smbToolType', () => {
    const value = {} as never;
    const wire = setBookingSlugParamsRequest.jsonOrThrow(value);
    const roundTripped = setBookingSlugParamsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
