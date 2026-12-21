import { describe, it, expect } from '@jest/globals';
import {
  dubbingTranscriptsResponseModel,
  dubbingTranscriptsResponseModelRequest,
  dubbingTranscriptsResponseModelResponse,
} from '../../../../src/api/types/DubbingTranscriptsResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('DubbingTranscriptsResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      transcriptFormat: 'srt',
      srt: 'test-value',
      webvtt: 'test-value',
      json: {
        language: 'test-value',
        utterances: [{ text: 'test-value', speakerId: 'test-value', startS: 1, endS: 1 }],
      },
    } as never;
    const wire = dubbingTranscriptsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = dubbingTranscriptsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit srt', () => {
    const value = {
      transcriptFormat: 'srt',
      webvtt: 'test-value',
      json: {
        language: 'test-value',
        utterances: [{ text: 'test-value', speakerId: 'test-value', startS: 1, endS: 1 }],
      },
    } as never;
    const wire = dubbingTranscriptsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = dubbingTranscriptsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit webvtt', () => {
    const value = {
      transcriptFormat: 'srt',
      srt: 'test-value',
      json: {
        language: 'test-value',
        utterances: [{ text: 'test-value', speakerId: 'test-value', startS: 1, endS: 1 }],
      },
    } as never;
    const wire = dubbingTranscriptsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = dubbingTranscriptsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit json', () => {
    const value = { transcriptFormat: 'srt', srt: 'test-value', webvtt: 'test-value' } as never;
    const wire = dubbingTranscriptsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = dubbingTranscriptsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
