import { describe, it, expect } from '@jest/globals';
import {
  bodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePost,
  bodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePostRequest,
  bodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePostResponse,
} from '../../../../../../../../src/api/resources/workspace/resources/resources/types/BodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePost', () => {
  it('round-trips fully populated', () => {
    const value = {
      resourceType: 'voice',
      userEmail: 'test-value',
      groupId: 'test-value',
      workspaceApiKeyId: 'test-value',
    } as never;
    const wire =
      bodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit userEmail', () => {
    const value = {
      resourceType: 'voice',
      groupId: 'test-value',
      workspaceApiKeyId: 'test-value',
    } as never;
    const wire =
      bodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit groupId', () => {
    const value = {
      resourceType: 'voice',
      userEmail: 'test-value',
      workspaceApiKeyId: 'test-value',
    } as never;
    const wire =
      bodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit workspaceApiKeyId', () => {
    const value = {
      resourceType: 'voice',
      userEmail: 'test-value',
      groupId: 'test-value',
    } as never;
    const wire =
      bodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
});
