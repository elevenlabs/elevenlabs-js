import { describe, it, expect } from '@jest/globals';
import {
  pendingSubscriptionSwitchResponseModel,
  pendingSubscriptionSwitchResponseModelRequest,
  pendingSubscriptionSwitchResponseModelResponse,
} from '../../../../src/api/types/PendingSubscriptionSwitchResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PendingSubscriptionSwitchResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      nextTier: 'free',
      nextBillingPeriod: 'monthly_period',
      timestampSeconds: 1,
    } as never;
    const wire = pendingSubscriptionSwitchResponseModelRequest.jsonOrThrow(value);
    const roundTripped = pendingSubscriptionSwitchResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric timestampSeconds', () => {
    const value = {
      nextTier: 'free',
      nextBillingPeriod: 'monthly_period',
      timestampSeconds: 'not-a-number',
    } as unknown;
    expect(() => pendingSubscriptionSwitchResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
