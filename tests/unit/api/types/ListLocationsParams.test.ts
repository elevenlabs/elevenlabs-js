import { describe, it, expect } from '@jest/globals';
import {
  listLocationsParams,
  listLocationsParamsRequest,
  listLocationsParamsResponse,
} from '../../../../src/api/types/ListLocationsParams';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ListLocationsParams', () => {
  it('round-trips fully populated', () => {
    const value = { smbToolType: 'list_locations' } as never;
    const wire = listLocationsParamsRequest.jsonOrThrow(value);
    const roundTripped = listLocationsParamsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit smbToolType', () => {
    const value = {} as never;
    const wire = listLocationsParamsRequest.jsonOrThrow(value);
    const roundTripped = listLocationsParamsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
