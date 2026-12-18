import { describe, it, expect } from '@jest/globals';
import {
  resellerTierResponse,
  resellerTierResponseRequest,
  resellerTierResponseResponse,
} from '../../../../src/api/types/ResellerTierResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ResellerTierResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      tierId: 'test-value',
      displayName: 'test-value',
      currency: 'USD',
      tierEconomics: {
        monthlyPriceUsd: 1,
        annualPriceUsd: 1,
        includedMinutesPerMonth: 1,
        channelPools: [{ channels: ['phone'], includedUnits: 0, overagePricePerUnitUsd: 0 }],
        overagePricePerMinuteUsd: 1,
        maxPhoneNumbers: 1,
        concurrentCalls: 1,
        maxActiveLocations: 1,
        maxCustomerFacingAgents: 1,
        maxTeamMembers: 1,
        assistantDailyMessages: 1,
      },
    } as never;
    const wire = resellerTierResponseRequest.jsonOrThrow(value);
    const roundTripped = resellerTierResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string tierId', () => {
    const value = {
      tierId: 42,
      displayName: 'test-value',
      currency: 'USD',
      tierEconomics: {
        monthlyPriceUsd: 1,
        annualPriceUsd: 1,
        includedMinutesPerMonth: 1,
        channelPools: [{ channels: ['phone'], includedUnits: 0, overagePricePerUnitUsd: 0 }],
        overagePricePerMinuteUsd: 1,
        maxPhoneNumbers: 1,
        concurrentCalls: 1,
        maxActiveLocations: 1,
        maxCustomerFacingAgents: 1,
        maxTeamMembers: 1,
        assistantDailyMessages: 1,
      },
    } as unknown;
    expect(() => resellerTierResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
