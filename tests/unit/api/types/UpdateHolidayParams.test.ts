import { describe, it, expect } from '@jest/globals';
import {
  updateHolidayParams,
  updateHolidayParamsRequest,
  updateHolidayParamsResponse,
} from '../../../../src/api/types/UpdateHolidayParams';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UpdateHolidayParams', () => {
  it('round-trips fully populated', () => {
    const value = { smbToolType: 'update_holiday' } as never;
    const wire = updateHolidayParamsRequest.jsonOrThrow(value);
    const roundTripped = updateHolidayParamsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit smbToolType', () => {
    const value = {} as never;
    const wire = updateHolidayParamsRequest.jsonOrThrow(value);
    const roundTripped = updateHolidayParamsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
