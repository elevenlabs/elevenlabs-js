import { describe, it, expect } from '@jest/globals';
import {
  receptionResellerWorkspaceTeamResponse,
  receptionResellerWorkspaceTeamResponseRequest,
  receptionResellerWorkspaceTeamResponseResponse,
} from '../../../../src/api/types/ReceptionResellerWorkspaceTeamResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionResellerWorkspaceTeamResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      members: [
        {
          userId: 'test-value',
          email: 'test-value',
          firstName: 'test-value',
          isOwner: true,
          isAdmin: true,
          pictureUrl: 'test-value',
          isSuspended: true,
        },
      ],
      invites: [
        {
          email: 'test-value',
          seatType: 'workspace_admin',
          invitingUserEmail: 'test-value',
          createdAtUnix: 1,
        },
      ],
      maxTeamMembers: 1,
      seatsUsed: 1,
    } as never;
    const wire = receptionResellerWorkspaceTeamResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionResellerWorkspaceTeamResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric maxTeamMembers', () => {
    const value = {
      members: [
        {
          userId: 'test-value',
          email: 'test-value',
          firstName: 'test-value',
          isOwner: true,
          isAdmin: true,
          pictureUrl: 'test-value',
          isSuspended: true,
        },
      ],
      invites: [
        {
          email: 'test-value',
          seatType: 'workspace_admin',
          invitingUserEmail: 'test-value',
          createdAtUnix: 1,
        },
      ],
      maxTeamMembers: 'not-a-number',
      seatsUsed: 1,
    } as unknown;
    expect(() => receptionResellerWorkspaceTeamResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
