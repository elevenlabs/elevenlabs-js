import { describe, it, expect } from '@jest/globals';
import {
  storedUsagePlatformLimit,
  storedUsagePlatformLimitRequest,
  storedUsagePlatformLimitResponse,
} from '../../../../src/api/types/StoredUsagePlatformLimit';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('StoredUsagePlatformLimit', () => {
  it('round-trips fully populated', () => {
    const value = { limit: 1, usage: 1 } as never;
    const wire = storedUsagePlatformLimitRequest.jsonOrThrow(value);
    const roundTripped = storedUsagePlatformLimitResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit limit', () => {
    const value = { usage: 1 } as never;
    const wire = storedUsagePlatformLimitRequest.jsonOrThrow(value);
    const roundTripped = storedUsagePlatformLimitResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit usage', () => {
    const value = { limit: 1 } as never;
    const wire = storedUsagePlatformLimitRequest.jsonOrThrow(value);
    const roundTripped = storedUsagePlatformLimitResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
