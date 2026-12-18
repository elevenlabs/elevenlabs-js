import { describe, it, expect } from '@jest/globals';
import {
  receptionTeamMemberResponse,
  receptionTeamMemberResponseRequest,
  receptionTeamMemberResponseResponse,
} from '../../../../src/api/types/ReceptionTeamMemberResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionTeamMemberResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      userId: 'test-value',
      email: 'test-value',
      firstName: 'test-value',
      isOwner: true,
      isAdmin: true,
      pictureUrl: 'test-value',
      isSuspended: true,
    } as never;
    const wire = receptionTeamMemberResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionTeamMemberResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit firstName', () => {
    const value = {
      userId: 'test-value',
      email: 'test-value',
      isOwner: true,
      isAdmin: true,
      pictureUrl: 'test-value',
      isSuspended: true,
    } as never;
    const wire = receptionTeamMemberResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionTeamMemberResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pictureUrl', () => {
    const value = {
      userId: 'test-value',
      email: 'test-value',
      firstName: 'test-value',
      isOwner: true,
      isAdmin: true,
      isSuspended: true,
    } as never;
    const wire = receptionTeamMemberResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionTeamMemberResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isSuspended', () => {
    const value = {
      userId: 'test-value',
      email: 'test-value',
      firstName: 'test-value',
      isOwner: true,
      isAdmin: true,
      pictureUrl: 'test-value',
    } as never;
    const wire = receptionTeamMemberResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionTeamMemberResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string userId', () => {
    const value = {
      userId: 42,
      email: 'test-value',
      firstName: 'test-value',
      isOwner: true,
      isAdmin: true,
      pictureUrl: 'test-value',
      isSuspended: true,
    } as unknown;
    expect(() => receptionTeamMemberResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
