import { describe, it, expect } from '@jest/globals';
import {
  resellerWorkspacesResponse,
  resellerWorkspacesResponseRequest,
  resellerWorkspacesResponseResponse,
} from '../../../../src/api/types/ResellerWorkspacesResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ResellerWorkspacesResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      workspaces: [
        {
          workspaceId: 'test-value',
          businessName: 'test-value',
          billingTier: 'test-value',
          receptionistCount: 1,
          callsLast30Days: 1,
          createdAtUnix: 1,
          subscription: {
            tierId: 'test-value',
            subscriptionPriceUsd: 1,
            billingPeriod: 'monthly_period',
            billingPeriodEndUnix: 1,
            cancelAtUnix: 1,
            pendingDowngradeTier: 'test-value',
            pendingDowngradeAtUnix: 1,
          },
          chargeCustomer: true,
          canDelete: true,
          hasPaymentIssue: true,
          ownerEmail: 'test-value',
          onboardingCompletedAtUnix: 1,
          metadata: { key: 'test-value' },
        },
      ],
      total: 1,
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = resellerWorkspacesResponseRequest.jsonOrThrow(value);
    const roundTripped = resellerWorkspacesResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextCursor', () => {
    const value = {
      workspaces: [
        {
          workspaceId: 'test-value',
          businessName: 'test-value',
          billingTier: 'test-value',
          receptionistCount: 1,
          callsLast30Days: 1,
          createdAtUnix: 1,
          subscription: {
            tierId: 'test-value',
            subscriptionPriceUsd: 1,
            billingPeriod: 'monthly_period',
            billingPeriodEndUnix: 1,
            cancelAtUnix: 1,
            pendingDowngradeTier: 'test-value',
            pendingDowngradeAtUnix: 1,
          },
          chargeCustomer: true,
          canDelete: true,
          hasPaymentIssue: true,
          ownerEmail: 'test-value',
          onboardingCompletedAtUnix: 1,
          metadata: { key: 'test-value' },
        },
      ],
      total: 1,
      hasMore: true,
    } as never;
    const wire = resellerWorkspacesResponseRequest.jsonOrThrow(value);
    const roundTripped = resellerWorkspacesResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hasMore', () => {
    const value = {
      workspaces: [
        {
          workspaceId: 'test-value',
          businessName: 'test-value',
          billingTier: 'test-value',
          receptionistCount: 1,
          callsLast30Days: 1,
          createdAtUnix: 1,
          subscription: {
            tierId: 'test-value',
            subscriptionPriceUsd: 1,
            billingPeriod: 'monthly_period',
            billingPeriodEndUnix: 1,
            cancelAtUnix: 1,
            pendingDowngradeTier: 'test-value',
            pendingDowngradeAtUnix: 1,
          },
          chargeCustomer: true,
          canDelete: true,
          hasPaymentIssue: true,
          ownerEmail: 'test-value',
          onboardingCompletedAtUnix: 1,
          metadata: { key: 'test-value' },
        },
      ],
      total: 1,
      nextCursor: 'test-value',
    } as never;
    const wire = resellerWorkspacesResponseRequest.jsonOrThrow(value);
    const roundTripped = resellerWorkspacesResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric total', () => {
    const value = {
      workspaces: [
        {
          workspaceId: 'test-value',
          businessName: 'test-value',
          billingTier: 'test-value',
          receptionistCount: 1,
          callsLast30Days: 1,
          createdAtUnix: 1,
          subscription: {
            tierId: 'test-value',
            subscriptionPriceUsd: 1,
            billingPeriod: 'monthly_period',
            billingPeriodEndUnix: 1,
            cancelAtUnix: 1,
            pendingDowngradeTier: 'test-value',
            pendingDowngradeAtUnix: 1,
          },
          chargeCustomer: true,
          canDelete: true,
          hasPaymentIssue: true,
          ownerEmail: 'test-value',
          onboardingCompletedAtUnix: 1,
          metadata: { key: 'test-value' },
        },
      ],
      total: 'not-a-number',
      nextCursor: 'test-value',
      hasMore: true,
    } as unknown;
    expect(() => resellerWorkspacesResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
