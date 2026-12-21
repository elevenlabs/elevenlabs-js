import { describe, it, expect } from '@jest/globals';
import {
  messagesSearchResult,
  messagesSearchResultRequest,
  messagesSearchResultResponse,
} from '../../../../src/api/types/MessagesSearchResult';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('MessagesSearchResult', () => {
  it('round-trips fully populated', () => {
    const value = {
      conversationId: 'test-value',
      agentId: 'test-value',
      agentName: 'test-value',
      transcriptIndex: 1,
      chunkText: 'test-value',
      chunkHighlights: [{ value: 'test-value', isHit: true }],
      score: 1,
      conversationStartTimeUnixSecs: 1,
    } as never;
    const wire = messagesSearchResultRequest.jsonOrThrow(value);
    const roundTripped = messagesSearchResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit agentName', () => {
    const value = {
      conversationId: 'test-value',
      agentId: 'test-value',
      transcriptIndex: 1,
      chunkText: 'test-value',
      chunkHighlights: [{ value: 'test-value', isHit: true }],
      score: 1,
      conversationStartTimeUnixSecs: 1,
    } as never;
    const wire = messagesSearchResultRequest.jsonOrThrow(value);
    const roundTripped = messagesSearchResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit chunkHighlights', () => {
    const value = {
      conversationId: 'test-value',
      agentId: 'test-value',
      agentName: 'test-value',
      transcriptIndex: 1,
      chunkText: 'test-value',
      score: 1,
      conversationStartTimeUnixSecs: 1,
    } as never;
    const wire = messagesSearchResultRequest.jsonOrThrow(value);
    const roundTripped = messagesSearchResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string conversationId', () => {
    const value = {
      conversationId: 42,
      agentId: 'test-value',
      agentName: 'test-value',
      transcriptIndex: 1,
      chunkText: 'test-value',
      chunkHighlights: [{ value: 'test-value', isHit: true }],
      score: 1,
      conversationStartTimeUnixSecs: 1,
    } as unknown;
    expect(() => messagesSearchResultRequest.jsonOrThrow(value)).toThrow();
  });
});
