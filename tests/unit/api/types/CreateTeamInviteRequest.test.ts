import { describe, it, expect } from '@jest/globals';
import {
  createTeamInviteRequest,
  createTeamInviteRequestRequest,
  createTeamInviteRequestResponse,
} from '../../../../src/api/types/CreateTeamInviteRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateTeamInviteRequest', () => {
  it('round-trips fully populated', () => {
    const value = { email: 'test-value', role: 'workspace_admin' } as never;
    const wire = createTeamInviteRequestRequest.jsonOrThrow(value);
    const roundTripped = createTeamInviteRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit role', () => {
    const value = { email: 'test-value' } as never;
    const wire = createTeamInviteRequestRequest.jsonOrThrow(value);
    const roundTripped = createTeamInviteRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string email', () => {
    const value = { email: 42, role: 'workspace_admin' } as unknown;
    expect(() => createTeamInviteRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
