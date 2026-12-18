import { describe, it, expect } from '@jest/globals';
import {
  subscriptionPendingChange,
  subscriptionPendingChangeRequest,
  subscriptionPendingChangeResponse,
} from '../../../../src/api/types/SubscriptionPendingChange';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SubscriptionPendingChange', () => {
  it('accepts branch: PendingSubscriptionSwitchResponseModel', () => {
    const value = {
      kind: 'change',
      nextTier: 'free',
      nextBillingPeriod: 'monthly_period',
      timestampSeconds: 1,
    } as never;
    expect(() =>
      subscriptionPendingChangeResponse.parseOrThrow(
        subscriptionPendingChangeRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: PendingCancellationResponseModel', () => {
    const value = { kind: 'cancellation', timestampSeconds: 1 } as never;
    expect(() =>
      subscriptionPendingChangeResponse.parseOrThrow(
        subscriptionPendingChangeRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
