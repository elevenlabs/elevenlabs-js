import { describe, it, expect } from '@jest/globals';
import {
  messagesSearchResponse,
  messagesSearchResponseRequest,
  messagesSearchResponseResponse,
} from '../../../../src/api/types/MessagesSearchResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('MessagesSearchResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      meta: { total: 1, page: 1, pageSize: 1 },
      results: [
        {
          conversationId: 'test-value',
          agentId: 'test-value',
          agentName: 'test-value',
          transcriptIndex: 1,
          chunkText: 'test-value',
          chunkHighlights: [{ value: 'test-value', isHit: true }],
          score: 1,
          conversationStartTimeUnixSecs: 1,
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = messagesSearchResponseRequest.jsonOrThrow(value);
    const roundTripped = messagesSearchResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit meta', () => {
    const value = {
      results: [
        {
          conversationId: 'test-value',
          agentId: 'test-value',
          agentName: 'test-value',
          transcriptIndex: 1,
          chunkText: 'test-value',
          chunkHighlights: [{ value: 'test-value', isHit: true }],
          score: 1,
          conversationStartTimeUnixSecs: 1,
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = messagesSearchResponseRequest.jsonOrThrow(value);
    const roundTripped = messagesSearchResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextCursor', () => {
    const value = {
      meta: { total: 1, page: 1, pageSize: 1 },
      results: [
        {
          conversationId: 'test-value',
          agentId: 'test-value',
          agentName: 'test-value',
          transcriptIndex: 1,
          chunkText: 'test-value',
          chunkHighlights: [{ value: 'test-value', isHit: true }],
          score: 1,
          conversationStartTimeUnixSecs: 1,
        },
      ],
      hasMore: true,
    } as never;
    const wire = messagesSearchResponseRequest.jsonOrThrow(value);
    const roundTripped = messagesSearchResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
