import { describe, it, expect } from '@jest/globals';
import {
  bodyUploadFileV1ConvaiConversationsConversationIdFilesPost,
  bodyUploadFileV1ConvaiConversationsConversationIdFilesPostRequest,
  bodyUploadFileV1ConvaiConversationsConversationIdFilesPostResponse,
} from '../../../../../../../../../../src/api/resources/agents/resources/conversations/resources/files/types/BodyUploadFileV1ConvaiConversationsConversationIdFilesPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyUploadFileV1ConvaiConversationsConversationIdFilesPost', () => {
  it('round-trips fully populated', () => {
    const value = { file: new ArrayBuffer(0) } as never;
    const wire =
      bodyUploadFileV1ConvaiConversationsConversationIdFilesPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUploadFileV1ConvaiConversationsConversationIdFilesPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
