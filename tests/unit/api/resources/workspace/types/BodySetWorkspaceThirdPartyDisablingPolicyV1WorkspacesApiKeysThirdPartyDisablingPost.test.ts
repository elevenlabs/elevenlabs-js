import { describe, it, expect } from '@jest/globals';
import {
  bodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPost,
  setWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPostRequest,
  workspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPostResponse,
} from '../../../../../../src/api/resources/workspace/types/BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPost', () => {
  it('round-trips fully populated', () => {
    const value = { thirdPartyDisableAllowed: true } as never;
    const wire =
      setWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      workspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit thirdPartyDisableAllowed', () => {
    const value = {} as never;
    const wire =
      setWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      workspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
});
