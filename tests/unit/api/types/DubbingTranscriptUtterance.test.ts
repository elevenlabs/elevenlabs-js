import { describe, it, expect } from '@jest/globals';
import {
  dubbingTranscriptUtterance,
  dubbingTranscriptUtteranceRequest,
  dubbingTranscriptUtteranceResponse,
} from '../../../../src/api/types/DubbingTranscriptUtterance';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('DubbingTranscriptUtterance', () => {
  it('round-trips fully populated', () => {
    const value = {
      text: 'test-value',
      speakerId: 'test-value',
      startS: 1,
      endS: 1,
      words: [
        {
          text: 'test-value',
          wordType: 'test-value',
          startS: 1,
          endS: 1,
          characters: [{ text: 'test-value', startS: 1, endS: 1 }],
        },
      ],
    } as never;
    const wire = dubbingTranscriptUtteranceRequest.jsonOrThrow(value);
    const roundTripped = dubbingTranscriptUtteranceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit text', () => {
    const value = {
      speakerId: 'test-value',
      startS: 1,
      endS: 1,
      words: [
        {
          text: 'test-value',
          wordType: 'test-value',
          startS: 1,
          endS: 1,
          characters: [{ text: 'test-value', startS: 1, endS: 1 }],
        },
      ],
    } as never;
    const wire = dubbingTranscriptUtteranceRequest.jsonOrThrow(value);
    const roundTripped = dubbingTranscriptUtteranceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit speakerId', () => {
    const value = {
      text: 'test-value',
      startS: 1,
      endS: 1,
      words: [
        {
          text: 'test-value',
          wordType: 'test-value',
          startS: 1,
          endS: 1,
          characters: [{ text: 'test-value', startS: 1, endS: 1 }],
        },
      ],
    } as never;
    const wire = dubbingTranscriptUtteranceRequest.jsonOrThrow(value);
    const roundTripped = dubbingTranscriptUtteranceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit startS', () => {
    const value = {
      text: 'test-value',
      speakerId: 'test-value',
      endS: 1,
      words: [
        {
          text: 'test-value',
          wordType: 'test-value',
          startS: 1,
          endS: 1,
          characters: [{ text: 'test-value', startS: 1, endS: 1 }],
        },
      ],
    } as never;
    const wire = dubbingTranscriptUtteranceRequest.jsonOrThrow(value);
    const roundTripped = dubbingTranscriptUtteranceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit endS', () => {
    const value = {
      text: 'test-value',
      speakerId: 'test-value',
      startS: 1,
      words: [
        {
          text: 'test-value',
          wordType: 'test-value',
          startS: 1,
          endS: 1,
          characters: [{ text: 'test-value', startS: 1, endS: 1 }],
        },
      ],
    } as never;
    const wire = dubbingTranscriptUtteranceRequest.jsonOrThrow(value);
    const roundTripped = dubbingTranscriptUtteranceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit words', () => {
    const value = { text: 'test-value', speakerId: 'test-value', startS: 1, endS: 1 } as never;
    const wire = dubbingTranscriptUtteranceRequest.jsonOrThrow(value);
    const roundTripped = dubbingTranscriptUtteranceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
