import { describe, it, expect } from '@jest/globals';
import {
  resellerUpcomingPayment,
  resellerUpcomingPaymentRequest,
  resellerUpcomingPaymentResponse,
} from '../../../../src/api/types/ResellerUpcomingPayment';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ResellerUpcomingPayment', () => {
  it('round-trips fully populated', () => {
    const value = {
      workspaceId: 'test-value',
      workspaceName: 'test-value',
      subscription: {
        tierId: 'test-value',
        subscriptionPriceUsd: 1,
        billingPeriod: 'monthly_period',
        billingPeriodEndUnix: 1,
        cancelAtUnix: 1,
        pendingDowngradeTier: 'test-value',
        pendingDowngradeAtUnix: 1,
      },
      planUsd: 1,
      overageSoFarUsd: 1,
    } as never;
    const wire = resellerUpcomingPaymentRequest.jsonOrThrow(value);
    const roundTripped = resellerUpcomingPaymentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string workspaceId', () => {
    const value = {
      workspaceId: 42,
      workspaceName: 'test-value',
      subscription: {
        tierId: 'test-value',
        subscriptionPriceUsd: 1,
        billingPeriod: 'monthly_period',
        billingPeriodEndUnix: 1,
        cancelAtUnix: 1,
        pendingDowngradeTier: 'test-value',
        pendingDowngradeAtUnix: 1,
      },
      planUsd: 1,
      overageSoFarUsd: 1,
    } as unknown;
    expect(() => resellerUpcomingPaymentRequest.jsonOrThrow(value)).toThrow();
  });
});
