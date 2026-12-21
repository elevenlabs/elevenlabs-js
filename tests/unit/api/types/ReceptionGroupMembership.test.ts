import { describe, it, expect } from '@jest/globals';
import {
  receptionGroupMembership,
  receptionGroupMembershipRequest,
  receptionGroupMembershipResponse,
} from '../../../../src/api/types/ReceptionGroupMembership';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionGroupMembership', () => {
  it('round-trips fully populated', () => {
    const value = { label: 'test-value', rank: 0 } as never;
    const wire = receptionGroupMembershipRequest.jsonOrThrow(value);
    const roundTripped = receptionGroupMembershipResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit rank', () => {
    const value = { label: 'test-value' } as never;
    const wire = receptionGroupMembershipRequest.jsonOrThrow(value);
    const roundTripped = receptionGroupMembershipResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string label', () => {
    const value = { label: 42, rank: 0 } as unknown;
    expect(() => receptionGroupMembershipRequest.jsonOrThrow(value)).toThrow();
  });
});
