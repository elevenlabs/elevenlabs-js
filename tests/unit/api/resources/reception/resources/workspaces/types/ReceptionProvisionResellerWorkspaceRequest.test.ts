import { describe, it, expect } from '@jest/globals';
import {
  receptionProvisionResellerWorkspaceRequest,
  receptionProvisionResellerWorkspaceRequestRequest,
  receptionProvisionResellerWorkspaceRequestResponse,
} from '../../../../../../../../src/api/resources/reception/resources/workspaces/types/ReceptionProvisionResellerWorkspaceRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionProvisionResellerWorkspaceRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      businessName: 'test-value',
      vertical: 'salon_barbershop',
      businessCountry: 'test-value',
      language: 'test-value',
      templateId: 'test-value',
      chargeCustomer: true,
      subscription: { tierId: 'test-value', billingPeriod: 'monthly_period' },
      phoneNumber: 'test-value',
      members: [{ email: 'test-value', role: 'workspace_admin' }],
      completeOnboarding: true,
      metadata: { key: 'test-value' },
      idempotencyKey: 'test-value',
    } as never;
    const wire = receptionProvisionResellerWorkspaceRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionProvisionResellerWorkspaceRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit vertical', () => {
    const value = {
      businessName: 'test-value',
      businessCountry: 'test-value',
      language: 'test-value',
      templateId: 'test-value',
      chargeCustomer: true,
      subscription: { tierId: 'test-value', billingPeriod: 'monthly_period' },
      phoneNumber: 'test-value',
      members: [{ email: 'test-value', role: 'workspace_admin' }],
      completeOnboarding: true,
      metadata: { key: 'test-value' },
      idempotencyKey: 'test-value',
    } as never;
    const wire = receptionProvisionResellerWorkspaceRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionProvisionResellerWorkspaceRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit businessCountry', () => {
    const value = {
      businessName: 'test-value',
      vertical: 'salon_barbershop',
      language: 'test-value',
      templateId: 'test-value',
      chargeCustomer: true,
      subscription: { tierId: 'test-value', billingPeriod: 'monthly_period' },
      phoneNumber: 'test-value',
      members: [{ email: 'test-value', role: 'workspace_admin' }],
      completeOnboarding: true,
      metadata: { key: 'test-value' },
      idempotencyKey: 'test-value',
    } as never;
    const wire = receptionProvisionResellerWorkspaceRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionProvisionResellerWorkspaceRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit language', () => {
    const value = {
      businessName: 'test-value',
      vertical: 'salon_barbershop',
      businessCountry: 'test-value',
      templateId: 'test-value',
      chargeCustomer: true,
      subscription: { tierId: 'test-value', billingPeriod: 'monthly_period' },
      phoneNumber: 'test-value',
      members: [{ email: 'test-value', role: 'workspace_admin' }],
      completeOnboarding: true,
      metadata: { key: 'test-value' },
      idempotencyKey: 'test-value',
    } as never;
    const wire = receptionProvisionResellerWorkspaceRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionProvisionResellerWorkspaceRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit templateId', () => {
    const value = {
      businessName: 'test-value',
      vertical: 'salon_barbershop',
      businessCountry: 'test-value',
      language: 'test-value',
      chargeCustomer: true,
      subscription: { tierId: 'test-value', billingPeriod: 'monthly_period' },
      phoneNumber: 'test-value',
      members: [{ email: 'test-value', role: 'workspace_admin' }],
      completeOnboarding: true,
      metadata: { key: 'test-value' },
      idempotencyKey: 'test-value',
    } as never;
    const wire = receptionProvisionResellerWorkspaceRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionProvisionResellerWorkspaceRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit chargeCustomer', () => {
    const value = {
      businessName: 'test-value',
      vertical: 'salon_barbershop',
      businessCountry: 'test-value',
      language: 'test-value',
      templateId: 'test-value',
      subscription: { tierId: 'test-value', billingPeriod: 'monthly_period' },
      phoneNumber: 'test-value',
      members: [{ email: 'test-value', role: 'workspace_admin' }],
      completeOnboarding: true,
      metadata: { key: 'test-value' },
      idempotencyKey: 'test-value',
    } as never;
    const wire = receptionProvisionResellerWorkspaceRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionProvisionResellerWorkspaceRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit subscription', () => {
    const value = {
      businessName: 'test-value',
      vertical: 'salon_barbershop',
      businessCountry: 'test-value',
      language: 'test-value',
      templateId: 'test-value',
      chargeCustomer: true,
      phoneNumber: 'test-value',
      members: [{ email: 'test-value', role: 'workspace_admin' }],
      completeOnboarding: true,
      metadata: { key: 'test-value' },
      idempotencyKey: 'test-value',
    } as never;
    const wire = receptionProvisionResellerWorkspaceRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionProvisionResellerWorkspaceRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit phoneNumber', () => {
    const value = {
      businessName: 'test-value',
      vertical: 'salon_barbershop',
      businessCountry: 'test-value',
      language: 'test-value',
      templateId: 'test-value',
      chargeCustomer: true,
      subscription: { tierId: 'test-value', billingPeriod: 'monthly_period' },
      members: [{ email: 'test-value', role: 'workspace_admin' }],
      completeOnboarding: true,
      metadata: { key: 'test-value' },
      idempotencyKey: 'test-value',
    } as never;
    const wire = receptionProvisionResellerWorkspaceRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionProvisionResellerWorkspaceRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit members', () => {
    const value = {
      businessName: 'test-value',
      vertical: 'salon_barbershop',
      businessCountry: 'test-value',
      language: 'test-value',
      templateId: 'test-value',
      chargeCustomer: true,
      subscription: { tierId: 'test-value', billingPeriod: 'monthly_period' },
      phoneNumber: 'test-value',
      completeOnboarding: true,
      metadata: { key: 'test-value' },
      idempotencyKey: 'test-value',
    } as never;
    const wire = receptionProvisionResellerWorkspaceRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionProvisionResellerWorkspaceRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit completeOnboarding', () => {
    const value = {
      businessName: 'test-value',
      vertical: 'salon_barbershop',
      businessCountry: 'test-value',
      language: 'test-value',
      templateId: 'test-value',
      chargeCustomer: true,
      subscription: { tierId: 'test-value', billingPeriod: 'monthly_period' },
      phoneNumber: 'test-value',
      members: [{ email: 'test-value', role: 'workspace_admin' }],
      metadata: { key: 'test-value' },
      idempotencyKey: 'test-value',
    } as never;
    const wire = receptionProvisionResellerWorkspaceRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionProvisionResellerWorkspaceRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit metadata', () => {
    const value = {
      businessName: 'test-value',
      vertical: 'salon_barbershop',
      businessCountry: 'test-value',
      language: 'test-value',
      templateId: 'test-value',
      chargeCustomer: true,
      subscription: { tierId: 'test-value', billingPeriod: 'monthly_period' },
      phoneNumber: 'test-value',
      members: [{ email: 'test-value', role: 'workspace_admin' }],
      completeOnboarding: true,
      idempotencyKey: 'test-value',
    } as never;
    const wire = receptionProvisionResellerWorkspaceRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionProvisionResellerWorkspaceRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit idempotencyKey', () => {
    const value = {
      businessName: 'test-value',
      vertical: 'salon_barbershop',
      businessCountry: 'test-value',
      language: 'test-value',
      templateId: 'test-value',
      chargeCustomer: true,
      subscription: { tierId: 'test-value', billingPeriod: 'monthly_period' },
      phoneNumber: 'test-value',
      members: [{ email: 'test-value', role: 'workspace_admin' }],
      completeOnboarding: true,
      metadata: { key: 'test-value' },
    } as never;
    const wire = receptionProvisionResellerWorkspaceRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionProvisionResellerWorkspaceRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string businessName', () => {
    const value = {
      businessName: 42,
      vertical: 'salon_barbershop',
      businessCountry: 'test-value',
      language: 'test-value',
      templateId: 'test-value',
      chargeCustomer: true,
      subscription: { tierId: 'test-value', billingPeriod: 'monthly_period' },
      phoneNumber: 'test-value',
      members: [{ email: 'test-value', role: 'workspace_admin' }],
      completeOnboarding: true,
      metadata: { key: 'test-value' },
      idempotencyKey: 'test-value',
    } as unknown;
    expect(() => receptionProvisionResellerWorkspaceRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
