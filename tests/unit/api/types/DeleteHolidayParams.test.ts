import { describe, it, expect } from '@jest/globals';
import {
  deleteHolidayParams,
  deleteHolidayParamsRequest,
  deleteHolidayParamsResponse,
} from '../../../../src/api/types/DeleteHolidayParams';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('DeleteHolidayParams', () => {
  it('round-trips fully populated', () => {
    const value = { smbToolType: 'delete_holiday' } as never;
    const wire = deleteHolidayParamsRequest.jsonOrThrow(value);
    const roundTripped = deleteHolidayParamsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit smbToolType', () => {
    const value = {} as never;
    const wire = deleteHolidayParamsRequest.jsonOrThrow(value);
    const roundTripped = deleteHolidayParamsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
