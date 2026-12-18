import { describe, it, expect } from '@jest/globals';
import {
  listAssetsParams,
  listAssetsParamsRequest,
  listAssetsParamsResponse,
} from '../../../../src/api/types/ListAssetsParams';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ListAssetsParams', () => {
  it('round-trips fully populated', () => {
    const value = { listKwargs: { key: {} }, smbToolType: 'list_assets' } as never;
    const wire = listAssetsParamsRequest.jsonOrThrow(value);
    const roundTripped = listAssetsParamsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit listKwargs', () => {
    const value = { smbToolType: 'list_assets' } as never;
    const wire = listAssetsParamsRequest.jsonOrThrow(value);
    const roundTripped = listAssetsParamsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit smbToolType', () => {
    const value = { listKwargs: { key: {} } } as never;
    const wire = listAssetsParamsRequest.jsonOrThrow(value);
    const roundTripped = listAssetsParamsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
