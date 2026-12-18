import { describe, it, expect } from '@jest/globals';
import {
  resellerPeriodTier,
  resellerPeriodTierRequest,
  resellerPeriodTierResponse,
} from '../../../../src/api/types/ResellerPeriodTier';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ResellerPeriodTier', () => {
  it('round-trips fully populated', () => {
    const value = {
      tierId: 'test-value',
      tierName: 'test-value',
      credits: 1,
      channelPools: [{ channels: ['phone'], includedUnits: 1 }],
    } as never;
    const wire = resellerPeriodTierRequest.jsonOrThrow(value);
    const roundTripped = resellerPeriodTierResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string tierId', () => {
    const value = {
      tierId: 42,
      tierName: 'test-value',
      credits: 1,
      channelPools: [{ channels: ['phone'], includedUnits: 1 }],
    } as unknown;
    expect(() => resellerPeriodTierRequest.jsonOrThrow(value)).toThrow();
  });
});
