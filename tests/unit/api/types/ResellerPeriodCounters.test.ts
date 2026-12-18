import { describe, it, expect } from '@jest/globals';
import {
  resellerPeriodCounters,
  resellerPeriodCountersRequest,
  resellerPeriodCountersResponse,
} from '../../../../src/api/types/ResellerPeriodCounters';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ResellerPeriodCounters', () => {
  it('round-trips fully populated', () => {
    const value = {
      creditsUsed: 1,
      overageCredits: 1,
      channelPools: [{ channels: ['phone'], unitsUsed: 1 }],
    } as never;
    const wire = resellerPeriodCountersRequest.jsonOrThrow(value);
    const roundTripped = resellerPeriodCountersResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
