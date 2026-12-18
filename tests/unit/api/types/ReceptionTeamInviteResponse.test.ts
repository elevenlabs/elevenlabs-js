import { describe, it, expect } from '@jest/globals';
import {
  receptionTeamInviteResponse,
  receptionTeamInviteResponseRequest,
  receptionTeamInviteResponseResponse,
} from '../../../../src/api/types/ReceptionTeamInviteResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionTeamInviteResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      email: 'test-value',
      seatType: 'workspace_admin',
      invitingUserEmail: 'test-value',
      createdAtUnix: 1,
    } as never;
    const wire = receptionTeamInviteResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionTeamInviteResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit invitingUserEmail', () => {
    const value = { email: 'test-value', seatType: 'workspace_admin', createdAtUnix: 1 } as never;
    const wire = receptionTeamInviteResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionTeamInviteResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit createdAtUnix', () => {
    const value = {
      email: 'test-value',
      seatType: 'workspace_admin',
      invitingUserEmail: 'test-value',
    } as never;
    const wire = receptionTeamInviteResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionTeamInviteResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string email', () => {
    const value = {
      email: 42,
      seatType: 'workspace_admin',
      invitingUserEmail: 'test-value',
      createdAtUnix: 1,
    } as unknown;
    expect(() => receptionTeamInviteResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
