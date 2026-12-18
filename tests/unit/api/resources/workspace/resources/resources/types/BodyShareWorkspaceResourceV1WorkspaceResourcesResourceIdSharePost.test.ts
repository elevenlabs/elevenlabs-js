import { describe, it, expect } from '@jest/globals';
import {
  bodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePost,
  bodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostRequest,
  bodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostResponse,
} from '../../../../../../../../src/api/resources/workspace/resources/resources/types/BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePost', () => {
  it('round-trips fully populated', () => {
    const value = {
      role: 'admin',
      resourceType: 'voice',
      userEmail: 'test-value',
      groupId: 'test-value',
      workspaceApiKeyId: 'test-value',
    } as never;
    const wire =
      bodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit userEmail', () => {
    const value = {
      role: 'admin',
      resourceType: 'voice',
      groupId: 'test-value',
      workspaceApiKeyId: 'test-value',
    } as never;
    const wire =
      bodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit groupId', () => {
    const value = {
      role: 'admin',
      resourceType: 'voice',
      userEmail: 'test-value',
      workspaceApiKeyId: 'test-value',
    } as never;
    const wire =
      bodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit workspaceApiKeyId', () => {
    const value = {
      role: 'admin',
      resourceType: 'voice',
      userEmail: 'test-value',
      groupId: 'test-value',
    } as never;
    const wire =
      bodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
