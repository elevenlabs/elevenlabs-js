import { describe, it, expect } from '@jest/globals';
import {
  getConversationTagsPageResponseModel,
  getConversationTagsPageResponseModelRequest,
  getConversationTagsPageResponseModelResponse,
} from '../../../../src/api/types/GetConversationTagsPageResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetConversationTagsPageResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      conversationTags: [
        {
          tagId: 'test-value',
          workspaceId: 'test-value',
          ownerUserId: 'test-value',
          title: 'test-value',
          description: 'test-value',
          createdAtUnixSecs: 1,
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = getConversationTagsPageResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getConversationTagsPageResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextCursor', () => {
    const value = {
      conversationTags: [
        {
          tagId: 'test-value',
          workspaceId: 'test-value',
          ownerUserId: 'test-value',
          title: 'test-value',
          description: 'test-value',
          createdAtUnixSecs: 1,
        },
      ],
      hasMore: true,
    } as never;
    const wire = getConversationTagsPageResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getConversationTagsPageResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
