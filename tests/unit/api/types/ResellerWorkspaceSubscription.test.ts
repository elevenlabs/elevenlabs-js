import { describe, it, expect } from '@jest/globals';
import {
  resellerWorkspaceSubscription,
  resellerWorkspaceSubscriptionRequest,
  resellerWorkspaceSubscriptionResponse,
} from '../../../../src/api/types/ResellerWorkspaceSubscription';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ResellerWorkspaceSubscription', () => {
  it('round-trips fully populated', () => {
    const value = {
      tierId: 'test-value',
      subscriptionPriceUsd: 1,
      billingPeriod: 'monthly_period',
      billingPeriodEndUnix: 1,
      cancelAtUnix: 1,
      pendingDowngradeTier: 'test-value',
      pendingDowngradeAtUnix: 1,
    } as never;
    const wire = resellerWorkspaceSubscriptionRequest.jsonOrThrow(value);
    const roundTripped = resellerWorkspaceSubscriptionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit subscriptionPriceUsd', () => {
    const value = {
      tierId: 'test-value',
      billingPeriod: 'monthly_period',
      billingPeriodEndUnix: 1,
      cancelAtUnix: 1,
      pendingDowngradeTier: 'test-value',
      pendingDowngradeAtUnix: 1,
    } as never;
    const wire = resellerWorkspaceSubscriptionRequest.jsonOrThrow(value);
    const roundTripped = resellerWorkspaceSubscriptionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit cancelAtUnix', () => {
    const value = {
      tierId: 'test-value',
      subscriptionPriceUsd: 1,
      billingPeriod: 'monthly_period',
      billingPeriodEndUnix: 1,
      pendingDowngradeTier: 'test-value',
      pendingDowngradeAtUnix: 1,
    } as never;
    const wire = resellerWorkspaceSubscriptionRequest.jsonOrThrow(value);
    const roundTripped = resellerWorkspaceSubscriptionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pendingDowngradeTier', () => {
    const value = {
      tierId: 'test-value',
      subscriptionPriceUsd: 1,
      billingPeriod: 'monthly_period',
      billingPeriodEndUnix: 1,
      cancelAtUnix: 1,
      pendingDowngradeAtUnix: 1,
    } as never;
    const wire = resellerWorkspaceSubscriptionRequest.jsonOrThrow(value);
    const roundTripped = resellerWorkspaceSubscriptionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pendingDowngradeAtUnix', () => {
    const value = {
      tierId: 'test-value',
      subscriptionPriceUsd: 1,
      billingPeriod: 'monthly_period',
      billingPeriodEndUnix: 1,
      cancelAtUnix: 1,
      pendingDowngradeTier: 'test-value',
    } as never;
    const wire = resellerWorkspaceSubscriptionRequest.jsonOrThrow(value);
    const roundTripped = resellerWorkspaceSubscriptionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string tierId', () => {
    const value = {
      tierId: 42,
      subscriptionPriceUsd: 1,
      billingPeriod: 'monthly_period',
      billingPeriodEndUnix: 1,
      cancelAtUnix: 1,
      pendingDowngradeTier: 'test-value',
      pendingDowngradeAtUnix: 1,
    } as unknown;
    expect(() => resellerWorkspaceSubscriptionRequest.jsonOrThrow(value)).toThrow();
  });
});
