import { describe, it, expect } from '@jest/globals';
import {
  conversationHistoryFeedbackCommonModel,
  conversationHistoryFeedbackCommonModelRequest,
  conversationHistoryFeedbackCommonModelResponse,
} from '../../../../src/api/types/ConversationHistoryFeedbackCommonModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationHistoryFeedbackCommonModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      type: 'thumbs',
      overallScore: 'like',
      likes: 1,
      dislikes: 1,
      rating: 1,
      comment: 'test-value',
    } as never;
    const wire = conversationHistoryFeedbackCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryFeedbackCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = {
      overallScore: 'like',
      likes: 1,
      dislikes: 1,
      rating: 1,
      comment: 'test-value',
    } as never;
    const wire = conversationHistoryFeedbackCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryFeedbackCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit overallScore', () => {
    const value = {
      type: 'thumbs',
      likes: 1,
      dislikes: 1,
      rating: 1,
      comment: 'test-value',
    } as never;
    const wire = conversationHistoryFeedbackCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryFeedbackCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit likes', () => {
    const value = {
      type: 'thumbs',
      overallScore: 'like',
      dislikes: 1,
      rating: 1,
      comment: 'test-value',
    } as never;
    const wire = conversationHistoryFeedbackCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryFeedbackCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit dislikes', () => {
    const value = {
      type: 'thumbs',
      overallScore: 'like',
      likes: 1,
      rating: 1,
      comment: 'test-value',
    } as never;
    const wire = conversationHistoryFeedbackCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryFeedbackCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit rating', () => {
    const value = {
      type: 'thumbs',
      overallScore: 'like',
      likes: 1,
      dislikes: 1,
      comment: 'test-value',
    } as never;
    const wire = conversationHistoryFeedbackCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryFeedbackCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit comment', () => {
    const value = {
      type: 'thumbs',
      overallScore: 'like',
      likes: 1,
      dislikes: 1,
      rating: 1,
    } as never;
    const wire = conversationHistoryFeedbackCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryFeedbackCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
