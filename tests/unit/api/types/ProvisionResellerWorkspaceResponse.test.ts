import { describe, it, expect } from '@jest/globals';
import {
  provisionResellerWorkspaceResponse,
  provisionResellerWorkspaceResponseRequest,
  provisionResellerWorkspaceResponseResponse,
} from '../../../../src/api/types/ProvisionResellerWorkspaceResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ProvisionResellerWorkspaceResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      workspaceId: 'test-value',
      businessName: 'test-value',
      metadata: { key: 'test-value' },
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
      memberResults: [{ email: 'test-value', outcome: 'invited', errorStatus: 'test-value' }],
    } as never;
    const wire = provisionResellerWorkspaceResponseRequest.jsonOrThrow(value);
    const roundTripped = provisionResellerWorkspaceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit metadata', () => {
    const value = {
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
      memberResults: [{ email: 'test-value', outcome: 'invited', errorStatus: 'test-value' }],
    } as never;
    const wire = provisionResellerWorkspaceResponseRequest.jsonOrThrow(value);
    const roundTripped = provisionResellerWorkspaceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit subscription', () => {
    const value = {
      workspaceId: 'test-value',
      businessName: 'test-value',
      metadata: { key: 'test-value' },
      billingTier: 'test-value',
      receptionistCount: 1,
      callsLast30Days: 1,
      createdAtUnix: 1,
      chargeCustomer: true,
      canDelete: true,
      hasPaymentIssue: true,
      ownerEmail: 'test-value',
      onboardingCompletedAtUnix: 1,
      memberResults: [{ email: 'test-value', outcome: 'invited', errorStatus: 'test-value' }],
    } as never;
    const wire = provisionResellerWorkspaceResponseRequest.jsonOrThrow(value);
    const roundTripped = provisionResellerWorkspaceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit chargeCustomer', () => {
    const value = {
      workspaceId: 'test-value',
      businessName: 'test-value',
      metadata: { key: 'test-value' },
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
      canDelete: true,
      hasPaymentIssue: true,
      ownerEmail: 'test-value',
      onboardingCompletedAtUnix: 1,
      memberResults: [{ email: 'test-value', outcome: 'invited', errorStatus: 'test-value' }],
    } as never;
    const wire = provisionResellerWorkspaceResponseRequest.jsonOrThrow(value);
    const roundTripped = provisionResellerWorkspaceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit canDelete', () => {
    const value = {
      workspaceId: 'test-value',
      businessName: 'test-value',
      metadata: { key: 'test-value' },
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
      hasPaymentIssue: true,
      ownerEmail: 'test-value',
      onboardingCompletedAtUnix: 1,
      memberResults: [{ email: 'test-value', outcome: 'invited', errorStatus: 'test-value' }],
    } as never;
    const wire = provisionResellerWorkspaceResponseRequest.jsonOrThrow(value);
    const roundTripped = provisionResellerWorkspaceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hasPaymentIssue', () => {
    const value = {
      workspaceId: 'test-value',
      businessName: 'test-value',
      metadata: { key: 'test-value' },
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
      ownerEmail: 'test-value',
      onboardingCompletedAtUnix: 1,
      memberResults: [{ email: 'test-value', outcome: 'invited', errorStatus: 'test-value' }],
    } as never;
    const wire = provisionResellerWorkspaceResponseRequest.jsonOrThrow(value);
    const roundTripped = provisionResellerWorkspaceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit ownerEmail', () => {
    const value = {
      workspaceId: 'test-value',
      businessName: 'test-value',
      metadata: { key: 'test-value' },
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
      onboardingCompletedAtUnix: 1,
      memberResults: [{ email: 'test-value', outcome: 'invited', errorStatus: 'test-value' }],
    } as never;
    const wire = provisionResellerWorkspaceResponseRequest.jsonOrThrow(value);
    const roundTripped = provisionResellerWorkspaceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit onboardingCompletedAtUnix', () => {
    const value = {
      workspaceId: 'test-value',
      businessName: 'test-value',
      metadata: { key: 'test-value' },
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
      memberResults: [{ email: 'test-value', outcome: 'invited', errorStatus: 'test-value' }],
    } as never;
    const wire = provisionResellerWorkspaceResponseRequest.jsonOrThrow(value);
    const roundTripped = provisionResellerWorkspaceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit memberResults', () => {
    const value = {
      workspaceId: 'test-value',
      businessName: 'test-value',
      metadata: { key: 'test-value' },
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
    } as never;
    const wire = provisionResellerWorkspaceResponseRequest.jsonOrThrow(value);
    const roundTripped = provisionResellerWorkspaceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string workspaceId', () => {
    const value = {
      workspaceId: 42,
      businessName: 'test-value',
      metadata: { key: 'test-value' },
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
      memberResults: [{ email: 'test-value', outcome: 'invited', errorStatus: 'test-value' }],
    } as unknown;
    expect(() => provisionResellerWorkspaceResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
