import { describe, it, expect } from '@jest/globals';
import {
  createAssetParams,
  createAssetParamsRequest,
  createAssetParamsResponse,
} from '../../../../src/api/types/CreateAssetParams';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateAssetParams', () => {
  it('round-trips fully populated', () => {
    const value = { smbToolType: 'create_asset', perResourceTimezones: true } as never;
    const wire = createAssetParamsRequest.jsonOrThrow(value);
    const roundTripped = createAssetParamsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit smbToolType', () => {
    const value = { perResourceTimezones: true } as never;
    const wire = createAssetParamsRequest.jsonOrThrow(value);
    const roundTripped = createAssetParamsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit perResourceTimezones', () => {
    const value = { smbToolType: 'create_asset' } as never;
    const wire = createAssetParamsRequest.jsonOrThrow(value);
    const roundTripped = createAssetParamsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
