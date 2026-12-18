import { describe, it, expect } from '@jest/globals';
import {
  partialTranscript,
  partialTranscriptRequest,
  partialTranscriptResponse,
} from '../../../../src/api/types/PartialTranscript';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PartialTranscript', () => {
  it('round-trips fully populated', () => {
    const value = {
      messageType: 'partial_transcript',
      channelIndex: 1,
      text: 'test-value',
      turnProbability: 1,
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
    const wire = partialTranscriptRequest.jsonOrThrow(value);
    const roundTripped = partialTranscriptResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit messageType', () => {
    const value = {
      channelIndex: 1,
      text: 'test-value',
      turnProbability: 1,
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
    const wire = partialTranscriptRequest.jsonOrThrow(value);
    const roundTripped = partialTranscriptResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit channelIndex', () => {
    const value = {
      messageType: 'partial_transcript',
      text: 'test-value',
      turnProbability: 1,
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
    const wire = partialTranscriptRequest.jsonOrThrow(value);
    const roundTripped = partialTranscriptResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit turnProbability', () => {
    const value = {
      messageType: 'partial_transcript',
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
    const wire = partialTranscriptRequest.jsonOrThrow(value);
    const roundTripped = partialTranscriptResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit languageCode', () => {
    const value = {
      messageType: 'partial_transcript',
      channelIndex: 1,
      text: 'test-value',
      turnProbability: 1,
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
    const wire = partialTranscriptRequest.jsonOrThrow(value);
    const roundTripped = partialTranscriptResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit words', () => {
    const value = {
      messageType: 'partial_transcript',
      channelIndex: 1,
      text: 'test-value',
      turnProbability: 1,
      languageCode: 'test-value',
    } as never;
    const wire = partialTranscriptRequest.jsonOrThrow(value);
    const roundTripped = partialTranscriptResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string text', () => {
    const value = {
      messageType: 'partial_transcript',
      channelIndex: 1,
      text: 42,
      turnProbability: 1,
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
    expect(() => partialTranscriptRequest.jsonOrThrow(value)).toThrow();
  });
});
