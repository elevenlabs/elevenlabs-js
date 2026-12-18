import { describe, it, expect } from '@jest/globals';
import {
  receptionResellerBillingPeriod,
  receptionResellerBillingPeriodRequest,
  receptionResellerBillingPeriodResponse,
} from '../../../../src/api/types/ReceptionResellerBillingPeriod';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionResellerBillingPeriod', () => {
  it('round-trips fully populated', () => {
    const value = {
      billingCycleId: 'test-value',
      billingPeriod: 'monthly_period',
      startUnix: 1,
      endUnix: 1,
      closedBy: 'new_subscription',
      tier: {
        tierId: 'test-value',
        tierName: 'test-value',
        credits: 1,
        channelPools: [{ channels: ['phone'], includedUnits: 1 }],
      },
      counters: {
        creditsUsed: 1,
        overageCredits: 1,
        channelPools: [{ channels: ['phone'], unitsUsed: 1 }],
      },
    } as never;
    const wire = receptionResellerBillingPeriodRequest.jsonOrThrow(value);
    const roundTripped = receptionResellerBillingPeriodResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string billingCycleId', () => {
    const value = {
      billingCycleId: 42,
      billingPeriod: 'monthly_period',
      startUnix: 1,
      endUnix: 1,
      closedBy: 'new_subscription',
      tier: {
        tierId: 'test-value',
        tierName: 'test-value',
        credits: 1,
        channelPools: [{ channels: ['phone'], includedUnits: 1 }],
      },
      counters: {
        creditsUsed: 1,
        overageCredits: 1,
        channelPools: [{ channels: ['phone'], unitsUsed: 1 }],
      },
    } as unknown;
    expect(() => receptionResellerBillingPeriodRequest.jsonOrThrow(value)).toThrow();
  });
});
