import { describe, it, expect } from '@jest/globals';
import {
  updateMemberRequest,
  updateMemberRequestRequest,
  updateMemberRequestResponse,
} from '../../../../../../../../src/api/resources/workspace/resources/members/types/UpdateMemberRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UpdateMemberRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      email: 'test-value',
      isLocked: true,
      workspaceRole: 'workspace_admin',
      workspaceSeatType: 'workspace_admin',
      allowDowngradeToBasicSeat: true,
    } as never;
    const wire = updateMemberRequestRequest.jsonOrThrow(value);
    const roundTripped = updateMemberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isLocked', () => {
    const value = {
      email: 'test-value',
      workspaceRole: 'workspace_admin',
      workspaceSeatType: 'workspace_admin',
      allowDowngradeToBasicSeat: true,
    } as never;
    const wire = updateMemberRequestRequest.jsonOrThrow(value);
    const roundTripped = updateMemberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit workspaceRole', () => {
    const value = {
      email: 'test-value',
      isLocked: true,
      workspaceSeatType: 'workspace_admin',
      allowDowngradeToBasicSeat: true,
    } as never;
    const wire = updateMemberRequestRequest.jsonOrThrow(value);
    const roundTripped = updateMemberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit workspaceSeatType', () => {
    const value = {
      email: 'test-value',
      isLocked: true,
      workspaceRole: 'workspace_admin',
      allowDowngradeToBasicSeat: true,
    } as never;
    const wire = updateMemberRequestRequest.jsonOrThrow(value);
    const roundTripped = updateMemberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit allowDowngradeToBasicSeat', () => {
    const value = {
      email: 'test-value',
      isLocked: true,
      workspaceRole: 'workspace_admin',
      workspaceSeatType: 'workspace_admin',
    } as never;
    const wire = updateMemberRequestRequest.jsonOrThrow(value);
    const roundTripped = updateMemberRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string email', () => {
    const value = {
      email: 42,
      isLocked: true,
      workspaceRole: 'workspace_admin',
      workspaceSeatType: 'workspace_admin',
      allowDowngradeToBasicSeat: true,
    } as unknown;
    expect(() => updateMemberRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
