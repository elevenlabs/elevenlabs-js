import { describe, it, expect } from '@jest/globals';
import {
  diarizedTranscript,
  diarizedTranscriptRequest,
  diarizedTranscriptResponse,
} from '../../../../src/api/types/DiarizedTranscript';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('DiarizedTranscript', () => {
  it('round-trips fully populated', () => {
    const value = {
      messageType: 'diarized_transcript',
      channelIndex: 1,
      segmentIndex: 1,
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
    const wire = diarizedTranscriptRequest.jsonOrThrow(value);
    const roundTripped = diarizedTranscriptResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit messageType', () => {
    const value = {
      channelIndex: 1,
      segmentIndex: 1,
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
    const wire = diarizedTranscriptRequest.jsonOrThrow(value);
    const roundTripped = diarizedTranscriptResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit channelIndex', () => {
    const value = {
      messageType: 'diarized_transcript',
      segmentIndex: 1,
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
    const wire = diarizedTranscriptRequest.jsonOrThrow(value);
    const roundTripped = diarizedTranscriptResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric segmentIndex', () => {
    const value = {
      messageType: 'diarized_transcript',
      channelIndex: 1,
      segmentIndex: 'not-a-number',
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
    } as unknown;
    expect(() => diarizedTranscriptRequest.jsonOrThrow(value)).toThrow();
  });
});
