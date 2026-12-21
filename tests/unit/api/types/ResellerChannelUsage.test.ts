import { describe, it, expect } from '@jest/globals';
import {
  resellerChannelUsage,
  resellerChannelUsageRequest,
  resellerChannelUsageResponse,
} from '../../../../src/api/types/ResellerChannelUsage';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ResellerChannelUsage', () => {
  it('round-trips fully populated', () => {
    const value = { channel: 'phone', quantity: 1 } as never;
    const wire = resellerChannelUsageRequest.jsonOrThrow(value);
    const roundTripped = resellerChannelUsageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric quantity', () => {
    const value = { channel: 'phone', quantity: 'not-a-number' } as unknown;
    expect(() => resellerChannelUsageRequest.jsonOrThrow(value)).toThrow();
  });
});
