import { describe, it, expect } from '@jest/globals';
import {
  subscriptionUsageResponseModel,
  subscriptionUsageResponseModelRequest,
  subscriptionUsageResponseModelResponse,
} from '../../../../src/api/types/SubscriptionUsageResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SubscriptionUsageResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      rolloverCreditsQuota: 1,
      subscriptionCycleCreditsQuota: 1,
      manuallyGiftedCreditsQuota: 1,
      paygCreditsQuota: 1,
      rolloverCreditsUsed: 1,
      subscriptionCycleCreditsUsed: 1,
      manuallyGiftedCreditsUsed: 1,
      paygCreditsUsed: 1,
      paidUsageBasedCreditsUsed: 1,
      actualReportedCredits: 1,
    } as never;
    const wire = subscriptionUsageResponseModelRequest.jsonOrThrow(value);
    const roundTripped = subscriptionUsageResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit paygCreditsQuota', () => {
    const value = {
      rolloverCreditsQuota: 1,
      subscriptionCycleCreditsQuota: 1,
      manuallyGiftedCreditsQuota: 1,
      rolloverCreditsUsed: 1,
      subscriptionCycleCreditsUsed: 1,
      manuallyGiftedCreditsUsed: 1,
      paygCreditsUsed: 1,
      paidUsageBasedCreditsUsed: 1,
      actualReportedCredits: 1,
    } as never;
    const wire = subscriptionUsageResponseModelRequest.jsonOrThrow(value);
    const roundTripped = subscriptionUsageResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit paygCreditsUsed', () => {
    const value = {
      rolloverCreditsQuota: 1,
      subscriptionCycleCreditsQuota: 1,
      manuallyGiftedCreditsQuota: 1,
      paygCreditsQuota: 1,
      rolloverCreditsUsed: 1,
      subscriptionCycleCreditsUsed: 1,
      manuallyGiftedCreditsUsed: 1,
      paidUsageBasedCreditsUsed: 1,
      actualReportedCredits: 1,
    } as never;
    const wire = subscriptionUsageResponseModelRequest.jsonOrThrow(value);
    const roundTripped = subscriptionUsageResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric rolloverCreditsQuota', () => {
    const value = {
      rolloverCreditsQuota: 'not-a-number',
      subscriptionCycleCreditsQuota: 1,
      manuallyGiftedCreditsQuota: 1,
      paygCreditsQuota: 1,
      rolloverCreditsUsed: 1,
      subscriptionCycleCreditsUsed: 1,
      manuallyGiftedCreditsUsed: 1,
      paygCreditsUsed: 1,
      paidUsageBasedCreditsUsed: 1,
      actualReportedCredits: 1,
    } as unknown;
    expect(() => subscriptionUsageResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
