import { describe, it, expect } from '@jest/globals';
import {
  changeResellerTierRequest,
  changeResellerTierRequestRequest,
  changeResellerTierRequestResponse,
} from '../../../../../../../../src/api/resources/reception/resources/subscriptions/types/ChangeResellerTierRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ChangeResellerTierRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      tierId: 'test-value',
      billingPeriod: 'monthly_period',
      idempotencyKey: 'test-value',
    } as never;
    const wire = changeResellerTierRequestRequest.jsonOrThrow(value);
    const roundTripped = changeResellerTierRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit billingPeriod', () => {
    const value = { tierId: 'test-value', idempotencyKey: 'test-value' } as never;
    const wire = changeResellerTierRequestRequest.jsonOrThrow(value);
    const roundTripped = changeResellerTierRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit idempotencyKey', () => {
    const value = { tierId: 'test-value', billingPeriod: 'monthly_period' } as never;
    const wire = changeResellerTierRequestRequest.jsonOrThrow(value);
    const roundTripped = changeResellerTierRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string tierId', () => {
    const value = {
      tierId: 42,
      billingPeriod: 'monthly_period',
      idempotencyKey: 'test-value',
    } as unknown;
    expect(() => changeResellerTierRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
