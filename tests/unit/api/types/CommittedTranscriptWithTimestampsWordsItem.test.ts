import { describe, it, expect } from '@jest/globals';
import {
  committedTranscriptWithTimestampsWordsItem,
  committedTranscriptWithTimestampsWordsItemRequest,
  committedTranscriptWithTimestampsWordsItemResponse,
} from '../../../../src/api/types/CommittedTranscriptWithTimestampsWordsItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CommittedTranscriptWithTimestampsWordsItem', () => {
  it('round-trips fully populated', () => {
    const value = {
      text: 'test-value',
      start: 1,
      end: 1,
      type: 'word',
      speakerId: 'test-value',
      logprob: 1,
      characters: [{ text: 'test-value', start: 1, end: 1 }],
      channelIndex: 1,
    } as never;
    const wire = committedTranscriptWithTimestampsWordsItemRequest.jsonOrThrow(value);
    const roundTripped = committedTranscriptWithTimestampsWordsItemResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit start', () => {
    const value = {
      text: 'test-value',
      end: 1,
      type: 'word',
      speakerId: 'test-value',
      logprob: 1,
      characters: [{ text: 'test-value', start: 1, end: 1 }],
      channelIndex: 1,
    } as never;
    const wire = committedTranscriptWithTimestampsWordsItemRequest.jsonOrThrow(value);
    const roundTripped = committedTranscriptWithTimestampsWordsItemResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit end', () => {
    const value = {
      text: 'test-value',
      start: 1,
      type: 'word',
      speakerId: 'test-value',
      logprob: 1,
      characters: [{ text: 'test-value', start: 1, end: 1 }],
      channelIndex: 1,
    } as never;
    const wire = committedTranscriptWithTimestampsWordsItemRequest.jsonOrThrow(value);
    const roundTripped = committedTranscriptWithTimestampsWordsItemResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit speakerId', () => {
    const value = {
      text: 'test-value',
      start: 1,
      end: 1,
      type: 'word',
      logprob: 1,
      characters: [{ text: 'test-value', start: 1, end: 1 }],
      channelIndex: 1,
    } as never;
    const wire = committedTranscriptWithTimestampsWordsItemRequest.jsonOrThrow(value);
    const roundTripped = committedTranscriptWithTimestampsWordsItemResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit characters', () => {
    const value = {
      text: 'test-value',
      start: 1,
      end: 1,
      type: 'word',
      speakerId: 'test-value',
      logprob: 1,
      channelIndex: 1,
    } as never;
    const wire = committedTranscriptWithTimestampsWordsItemRequest.jsonOrThrow(value);
    const roundTripped = committedTranscriptWithTimestampsWordsItemResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit channelIndex', () => {
    const value = {
      text: 'test-value',
      start: 1,
      end: 1,
      type: 'word',
      speakerId: 'test-value',
      logprob: 1,
      characters: [{ text: 'test-value', start: 1, end: 1 }],
    } as never;
    const wire = committedTranscriptWithTimestampsWordsItemRequest.jsonOrThrow(value);
    const roundTripped = committedTranscriptWithTimestampsWordsItemResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string text', () => {
    const value = {
      text: 42,
      start: 1,
      end: 1,
      type: 'word',
      speakerId: 'test-value',
      logprob: 1,
      characters: [{ text: 'test-value', start: 1, end: 1 }],
      channelIndex: 1,
    } as unknown;
    expect(() => committedTranscriptWithTimestampsWordsItemRequest.jsonOrThrow(value)).toThrow();
  });
});
