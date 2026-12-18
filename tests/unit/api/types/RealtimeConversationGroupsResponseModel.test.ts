import { describe, it, expect } from '@jest/globals';
import {
  realtimeConversationGroupsResponseModel,
  realtimeConversationGroupsResponseModelRequest,
  realtimeConversationGroupsResponseModelResponse,
} from '../../../../src/api/types/RealtimeConversationGroupsResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('RealtimeConversationGroupsResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      conversationGroups: [
        {
          id: 'test-value',
          title: 'test-value',
          description: 'test-value',
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          sharing: { peopleCount: 1, sharedWithEveryone: true },
          createdAtUnixSecs: 1,
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = realtimeConversationGroupsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = realtimeConversationGroupsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextCursor', () => {
    const value = {
      conversationGroups: [
        {
          id: 'test-value',
          title: 'test-value',
          description: 'test-value',
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          sharing: { peopleCount: 1, sharedWithEveryone: true },
          createdAtUnixSecs: 1,
        },
      ],
      hasMore: true,
    } as never;
    const wire = realtimeConversationGroupsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = realtimeConversationGroupsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hasMore', () => {
    const value = {
      conversationGroups: [
        {
          id: 'test-value',
          title: 'test-value',
          description: 'test-value',
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          sharing: { peopleCount: 1, sharedWithEveryone: true },
          createdAtUnixSecs: 1,
        },
      ],
      nextCursor: 'test-value',
    } as never;
    const wire = realtimeConversationGroupsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = realtimeConversationGroupsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
