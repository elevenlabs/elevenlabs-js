import { describe, it, expect } from '@jest/globals';
import {
  bodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPost,
  bodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPostRequest,
  bodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPostResponse,
} from '../../../../../../../../src/api/resources/workspace/resources/invites/types/BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      emails: ['test-value'],
      seatType: 'workspace_admin',
      groupIds: ['test-value'],
      usageLimit: 0,
    } as never;
    const wire = bodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit seatType', () => {
    const value = { emails: ['test-value'], groupIds: ['test-value'], usageLimit: 0 } as never;
    const wire = bodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit groupIds', () => {
    const value = { emails: ['test-value'], seatType: 'workspace_admin', usageLimit: 0 } as never;
    const wire = bodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit usageLimit', () => {
    const value = {
      emails: ['test-value'],
      seatType: 'workspace_admin',
      groupIds: ['test-value'],
    } as never;
    const wire = bodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
