import { describe, it, expect } from '@jest/globals';
import {
  bodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePost,
  bodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePostRequest,
  bodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePostResponse,
} from '../../../../../../../../../../src/api/resources/workspace/resources/groups/resources/members/types/BodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePost', () => {
  it('round-trips fully populated', () => {
    const value = { email: 'test-value' } as never;
    const wire =
      bodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string email', () => {
    const value = { email: 42 } as unknown;
    expect(() =>
      bodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePostRequest.jsonOrThrow(
        value,
      ),
    ).toThrow();
  });
});
