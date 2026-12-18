import { describe, it, expect } from '@jest/globals';
import {
  resellerTierEconomics,
  resellerTierEconomicsRequest,
  resellerTierEconomicsResponse,
} from '../../../../src/api/types/ResellerTierEconomics';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ResellerTierEconomics', () => {
  it('round-trips fully populated', () => {
    const value = {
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
    } as never;
    const wire = resellerTierEconomicsRequest.jsonOrThrow(value);
    const roundTripped = resellerTierEconomicsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit channelPools', () => {
    const value = {
      monthlyPriceUsd: 1,
      annualPriceUsd: 1,
      includedMinutesPerMonth: 1,
      overagePricePerMinuteUsd: 1,
      maxPhoneNumbers: 1,
      concurrentCalls: 1,
      maxActiveLocations: 1,
      maxCustomerFacingAgents: 1,
      maxTeamMembers: 1,
      assistantDailyMessages: 1,
    } as never;
    const wire = resellerTierEconomicsRequest.jsonOrThrow(value);
    const roundTripped = resellerTierEconomicsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric monthlyPriceUsd', () => {
    const value = {
      monthlyPriceUsd: 'not-a-number',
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
    } as unknown;
    expect(() => resellerTierEconomicsRequest.jsonOrThrow(value)).toThrow();
  });
});
