import { describe, it, expect } from '@jest/globals';
import {
  speakerSeparationResponseModel,
  speakerSeparationResponseModelRequest,
  speakerSeparationResponseModelResponse,
} from '../../../../src/api/types/SpeakerSeparationResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SpeakerSeparationResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      voiceId: 'test-value',
      sampleId: 'test-value',
      status: 'not_started',
      speakers: {
        key: { speakerId: 'test-value', durationSecs: 1, utterances: [{ start: 1, end: 1 }] },
      },
      selectedSpeakerIds: ['test-value'],
    } as never;
    const wire = speakerSeparationResponseModelRequest.jsonOrThrow(value);
    const roundTripped = speakerSeparationResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit speakers', () => {
    const value = {
      voiceId: 'test-value',
      sampleId: 'test-value',
      status: 'not_started',
      selectedSpeakerIds: ['test-value'],
    } as never;
    const wire = speakerSeparationResponseModelRequest.jsonOrThrow(value);
    const roundTripped = speakerSeparationResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit selectedSpeakerIds', () => {
    const value = {
      voiceId: 'test-value',
      sampleId: 'test-value',
      status: 'not_started',
      speakers: {
        key: { speakerId: 'test-value', durationSecs: 1, utterances: [{ start: 1, end: 1 }] },
      },
    } as never;
    const wire = speakerSeparationResponseModelRequest.jsonOrThrow(value);
    const roundTripped = speakerSeparationResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string voiceId', () => {
    const value = {
      voiceId: 42,
      sampleId: 'test-value',
      status: 'not_started',
      speakers: {
        key: { speakerId: 'test-value', durationSecs: 1, utterances: [{ start: 1, end: 1 }] },
      },
      selectedSpeakerIds: ['test-value'],
    } as unknown;
    expect(() => speakerSeparationResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
