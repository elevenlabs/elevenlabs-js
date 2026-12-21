import { describe, it, expect } from '@jest/globals';
import {
  bodySmbCancelTeamInvite,
  bodySmbCancelTeamInviteRequest,
  bodySmbCancelTeamInviteResponse,
} from '../../../../../../../../../../src/api/resources/reception/resources/team/resources/invites/types/BodySmbCancelTeamInvite';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodySmbCancelTeamInvite', () => {
  it('round-trips fully populated', () => {
    const value = { email: 'test-value' } as never;
    const wire = bodySmbCancelTeamInviteRequest.jsonOrThrow(value);
    const roundTripped = bodySmbCancelTeamInviteResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string email', () => {
    const value = { email: 42 } as unknown;
    expect(() => bodySmbCancelTeamInviteRequest.jsonOrThrow(value)).toThrow();
  });
});
