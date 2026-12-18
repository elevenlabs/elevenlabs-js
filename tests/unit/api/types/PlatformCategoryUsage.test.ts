import { describe, it, expect } from '@jest/globals';
import {
  platformCategoryUsage,
  platformCategoryUsageRequest,
  platformCategoryUsageResponse,
} from '../../../../src/api/types/PlatformCategoryUsage';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PlatformCategoryUsage', () => {
  it('round-trips fully populated', () => {
    const value = { credits: 1, price: 1, quantity: 1 } as never;
    const wire = platformCategoryUsageRequest.jsonOrThrow(value);
    const roundTripped = platformCategoryUsageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit credits', () => {
    const value = { price: 1, quantity: 1 } as never;
    const wire = platformCategoryUsageRequest.jsonOrThrow(value);
    const roundTripped = platformCategoryUsageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit price', () => {
    const value = { credits: 1, quantity: 1 } as never;
    const wire = platformCategoryUsageRequest.jsonOrThrow(value);
    const roundTripped = platformCategoryUsageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit quantity', () => {
    const value = { credits: 1, price: 1 } as never;
    const wire = platformCategoryUsageRequest.jsonOrThrow(value);
    const roundTripped = platformCategoryUsageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
