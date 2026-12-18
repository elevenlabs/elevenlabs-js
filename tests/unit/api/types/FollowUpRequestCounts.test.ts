import { describe, it, expect } from '@jest/globals';
import {
  followUpRequestCounts,
  followUpRequestCountsRequest,
  followUpRequestCountsResponse,
} from '../../../../src/api/types/FollowUpRequestCounts';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('FollowUpRequestCounts', () => {
  it('round-trips fully populated', () => {
    const value = { requested: 1, requestedByDisposition: { key: 1 }, distinctLeads: 1 } as never;
    const wire = followUpRequestCountsRequest.jsonOrThrow(value);
    const roundTripped = followUpRequestCountsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric requested', () => {
    const value = {
      requested: 'not-a-number',
      requestedByDisposition: { key: 1 },
      distinctLeads: 1,
    } as unknown;
    expect(() => followUpRequestCountsRequest.jsonOrThrow(value)).toThrow();
  });
});
