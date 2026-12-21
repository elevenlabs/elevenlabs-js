import { describe, it, expect } from '@jest/globals';
import {
  committedTranscriptWithTimestamps,
  committedTranscriptWithTimestampsRequest,
  committedTranscriptWithTimestampsResponse,
} from '../../../../src/api/types/CommittedTranscriptWithTimestamps';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CommittedTranscriptWithTimestamps', () => {
  it('round-trips fully populated', () => {
    const value = {
      messageType: 'committed_transcript_with_timestamps',
      channelIndex: 1,
      text: 'test-value',
      languageCode: 'test-value',
      words: [
        {
          text: 'test-value',
          start: 1,
          end: 1,
          type: 'word',
          speakerId: 'test-value',
          logprob: 1,
          characters: [{ text: 'test-value', start: 1, end: 1 }],
          channelIndex: 1,
        },
      ],
    } as never;
    const wire = committedTranscriptWithTimestampsRequest.jsonOrThrow(value);
    const roundTripped = committedTranscriptWithTimestampsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit messageType', () => {
    const value = {
      channelIndex: 1,
      text: 'test-value',
      languageCode: 'test-value',
      words: [
        {
          text: 'test-value',
          start: 1,
          end: 1,
          type: 'word',
          speakerId: 'test-value',
          logprob: 1,
          characters: [{ text: 'test-value', start: 1, end: 1 }],
          channelIndex: 1,
        },
      ],
    } as never;
    const wire = committedTranscriptWithTimestampsRequest.jsonOrThrow(value);
    const roundTripped = committedTranscriptWithTimestampsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit channelIndex', () => {
    const value = {
      messageType: 'committed_transcript_with_timestamps',
      text: 'test-value',
      languageCode: 'test-value',
      words: [
        {
          text: 'test-value',
          start: 1,
          end: 1,
          type: 'word',
          speakerId: 'test-value',
          logprob: 1,
          characters: [{ text: 'test-value', start: 1, end: 1 }],
          channelIndex: 1,
        },
      ],
    } as never;
    const wire = committedTranscriptWithTimestampsRequest.jsonOrThrow(value);
    const roundTripped = committedTranscriptWithTimestampsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit languageCode', () => {
    const value = {
      messageType: 'committed_transcript_with_timestamps',
      channelIndex: 1,
      text: 'test-value',
      words: [
        {
          text: 'test-value',
          start: 1,
          end: 1,
          type: 'word',
          speakerId: 'test-value',
          logprob: 1,
          characters: [{ text: 'test-value', start: 1, end: 1 }],
          channelIndex: 1,
        },
      ],
    } as never;
    const wire = committedTranscriptWithTimestampsRequest.jsonOrThrow(value);
    const roundTripped = committedTranscriptWithTimestampsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit words', () => {
    const value = {
      messageType: 'committed_transcript_with_timestamps',
      channelIndex: 1,
      text: 'test-value',
      languageCode: 'test-value',
    } as never;
    const wire = committedTranscriptWithTimestampsRequest.jsonOrThrow(value);
    const roundTripped = committedTranscriptWithTimestampsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string text', () => {
    const value = {
      messageType: 'committed_transcript_with_timestamps',
      channelIndex: 1,
      text: 42,
      languageCode: 'test-value',
      words: [
        {
          text: 'test-value',
          start: 1,
          end: 1,
          type: 'word',
          speakerId: 'test-value',
          logprob: 1,
          characters: [{ text: 'test-value', start: 1, end: 1 }],
          channelIndex: 1,
        },
      ],
    } as unknown;
    expect(() => committedTranscriptWithTimestampsRequest.jsonOrThrow(value)).toThrow();
  });
});
