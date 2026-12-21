import { describe, it, expect } from '@jest/globals';
import {
  closedOutcome,
  closedOutcomeRequest,
  closedOutcomeResponse,
} from '../../../../src/api/types/ClosedOutcome';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ClosedOutcome', () => {
  it('round-trips fully populated', () => {
    const value = { reason: 'withdrawn', at: 1, byUserId: 'test-value' } as never;
    const wire = closedOutcomeRequest.jsonOrThrow(value);
    const roundTripped = closedOutcomeResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric at', () => {
    const value = { reason: 'withdrawn', at: 'not-a-number', byUserId: 'test-value' } as unknown;
    expect(() => closedOutcomeRequest.jsonOrThrow(value)).toThrow();
  });
});
