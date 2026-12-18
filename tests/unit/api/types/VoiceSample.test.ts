import { describe, it, expect } from '@jest/globals';
import {
  voiceSample,
  voiceSampleRequest,
  voiceSampleResponse,
} from '../../../../src/api/types/VoiceSample';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('VoiceSample', () => {
  it('round-trips fully populated', () => {
    const value = {
      sampleId: 'test-value',
      fileName: 'test-value',
      mimeType: 'test-value',
      sizeBytes: 1,
      hash: 'test-value',
      durationSecs: 1,
      removeBackgroundNoise: true,
      hasIsolatedAudio: true,
      hasIsolatedAudioPreview: true,
      speakerSeparation: {
        voiceId: 'test-value',
        sampleId: 'test-value',
        status: 'not_started',
        speakers: { key: { speakerId: 'test-value', durationSecs: 1 } },
        selectedSpeakerIds: ['test-value'],
      },
      trimStart: 1,
      trimEnd: 1,
    } as never;
    const wire = voiceSampleRequest.jsonOrThrow(value);
    const roundTripped = voiceSampleResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sampleId', () => {
    const value = {
      fileName: 'test-value',
      mimeType: 'test-value',
      sizeBytes: 1,
      hash: 'test-value',
      durationSecs: 1,
      removeBackgroundNoise: true,
      hasIsolatedAudio: true,
      hasIsolatedAudioPreview: true,
      speakerSeparation: {
        voiceId: 'test-value',
        sampleId: 'test-value',
        status: 'not_started',
        speakers: { key: { speakerId: 'test-value', durationSecs: 1 } },
        selectedSpeakerIds: ['test-value'],
      },
      trimStart: 1,
      trimEnd: 1,
    } as never;
    const wire = voiceSampleRequest.jsonOrThrow(value);
    const roundTripped = voiceSampleResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit fileName', () => {
    const value = {
      sampleId: 'test-value',
      mimeType: 'test-value',
      sizeBytes: 1,
      hash: 'test-value',
      durationSecs: 1,
      removeBackgroundNoise: true,
      hasIsolatedAudio: true,
      hasIsolatedAudioPreview: true,
      speakerSeparation: {
        voiceId: 'test-value',
        sampleId: 'test-value',
        status: 'not_started',
        speakers: { key: { speakerId: 'test-value', durationSecs: 1 } },
        selectedSpeakerIds: ['test-value'],
      },
      trimStart: 1,
      trimEnd: 1,
    } as never;
    const wire = voiceSampleRequest.jsonOrThrow(value);
    const roundTripped = voiceSampleResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mimeType', () => {
    const value = {
      sampleId: 'test-value',
      fileName: 'test-value',
      sizeBytes: 1,
      hash: 'test-value',
      durationSecs: 1,
      removeBackgroundNoise: true,
      hasIsolatedAudio: true,
      hasIsolatedAudioPreview: true,
      speakerSeparation: {
        voiceId: 'test-value',
        sampleId: 'test-value',
        status: 'not_started',
        speakers: { key: { speakerId: 'test-value', durationSecs: 1 } },
        selectedSpeakerIds: ['test-value'],
      },
      trimStart: 1,
      trimEnd: 1,
    } as never;
    const wire = voiceSampleRequest.jsonOrThrow(value);
    const roundTripped = voiceSampleResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sizeBytes', () => {
    const value = {
      sampleId: 'test-value',
      fileName: 'test-value',
      mimeType: 'test-value',
      hash: 'test-value',
      durationSecs: 1,
      removeBackgroundNoise: true,
      hasIsolatedAudio: true,
      hasIsolatedAudioPreview: true,
      speakerSeparation: {
        voiceId: 'test-value',
        sampleId: 'test-value',
        status: 'not_started',
        speakers: { key: { speakerId: 'test-value', durationSecs: 1 } },
        selectedSpeakerIds: ['test-value'],
      },
      trimStart: 1,
      trimEnd: 1,
    } as never;
    const wire = voiceSampleRequest.jsonOrThrow(value);
    const roundTripped = voiceSampleResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hash', () => {
    const value = {
      sampleId: 'test-value',
      fileName: 'test-value',
      mimeType: 'test-value',
      sizeBytes: 1,
      durationSecs: 1,
      removeBackgroundNoise: true,
      hasIsolatedAudio: true,
      hasIsolatedAudioPreview: true,
      speakerSeparation: {
        voiceId: 'test-value',
        sampleId: 'test-value',
        status: 'not_started',
        speakers: { key: { speakerId: 'test-value', durationSecs: 1 } },
        selectedSpeakerIds: ['test-value'],
      },
      trimStart: 1,
      trimEnd: 1,
    } as never;
    const wire = voiceSampleRequest.jsonOrThrow(value);
    const roundTripped = voiceSampleResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit durationSecs', () => {
    const value = {
      sampleId: 'test-value',
      fileName: 'test-value',
      mimeType: 'test-value',
      sizeBytes: 1,
      hash: 'test-value',
      removeBackgroundNoise: true,
      hasIsolatedAudio: true,
      hasIsolatedAudioPreview: true,
      speakerSeparation: {
        voiceId: 'test-value',
        sampleId: 'test-value',
        status: 'not_started',
        speakers: { key: { speakerId: 'test-value', durationSecs: 1 } },
        selectedSpeakerIds: ['test-value'],
      },
      trimStart: 1,
      trimEnd: 1,
    } as never;
    const wire = voiceSampleRequest.jsonOrThrow(value);
    const roundTripped = voiceSampleResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit removeBackgroundNoise', () => {
    const value = {
      sampleId: 'test-value',
      fileName: 'test-value',
      mimeType: 'test-value',
      sizeBytes: 1,
      hash: 'test-value',
      durationSecs: 1,
      hasIsolatedAudio: true,
      hasIsolatedAudioPreview: true,
      speakerSeparation: {
        voiceId: 'test-value',
        sampleId: 'test-value',
        status: 'not_started',
        speakers: { key: { speakerId: 'test-value', durationSecs: 1 } },
        selectedSpeakerIds: ['test-value'],
      },
      trimStart: 1,
      trimEnd: 1,
    } as never;
    const wire = voiceSampleRequest.jsonOrThrow(value);
    const roundTripped = voiceSampleResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hasIsolatedAudio', () => {
    const value = {
      sampleId: 'test-value',
      fileName: 'test-value',
      mimeType: 'test-value',
      sizeBytes: 1,
      hash: 'test-value',
      durationSecs: 1,
      removeBackgroundNoise: true,
      hasIsolatedAudioPreview: true,
      speakerSeparation: {
        voiceId: 'test-value',
        sampleId: 'test-value',
        status: 'not_started',
        speakers: { key: { speakerId: 'test-value', durationSecs: 1 } },
        selectedSpeakerIds: ['test-value'],
      },
      trimStart: 1,
      trimEnd: 1,
    } as never;
    const wire = voiceSampleRequest.jsonOrThrow(value);
    const roundTripped = voiceSampleResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hasIsolatedAudioPreview', () => {
    const value = {
      sampleId: 'test-value',
      fileName: 'test-value',
      mimeType: 'test-value',
      sizeBytes: 1,
      hash: 'test-value',
      durationSecs: 1,
      removeBackgroundNoise: true,
      hasIsolatedAudio: true,
      speakerSeparation: {
        voiceId: 'test-value',
        sampleId: 'test-value',
        status: 'not_started',
        speakers: { key: { speakerId: 'test-value', durationSecs: 1 } },
        selectedSpeakerIds: ['test-value'],
      },
      trimStart: 1,
      trimEnd: 1,
    } as never;
    const wire = voiceSampleRequest.jsonOrThrow(value);
    const roundTripped = voiceSampleResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit speakerSeparation', () => {
    const value = {
      sampleId: 'test-value',
      fileName: 'test-value',
      mimeType: 'test-value',
      sizeBytes: 1,
      hash: 'test-value',
      durationSecs: 1,
      removeBackgroundNoise: true,
      hasIsolatedAudio: true,
      hasIsolatedAudioPreview: true,
      trimStart: 1,
      trimEnd: 1,
    } as never;
    const wire = voiceSampleRequest.jsonOrThrow(value);
    const roundTripped = voiceSampleResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit trimStart', () => {
    const value = {
      sampleId: 'test-value',
      fileName: 'test-value',
      mimeType: 'test-value',
      sizeBytes: 1,
      hash: 'test-value',
      durationSecs: 1,
      removeBackgroundNoise: true,
      hasIsolatedAudio: true,
      hasIsolatedAudioPreview: true,
      speakerSeparation: {
        voiceId: 'test-value',
        sampleId: 'test-value',
        status: 'not_started',
        speakers: { key: { speakerId: 'test-value', durationSecs: 1 } },
        selectedSpeakerIds: ['test-value'],
      },
      trimEnd: 1,
    } as never;
    const wire = voiceSampleRequest.jsonOrThrow(value);
    const roundTripped = voiceSampleResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit trimEnd', () => {
    const value = {
      sampleId: 'test-value',
      fileName: 'test-value',
      mimeType: 'test-value',
      sizeBytes: 1,
      hash: 'test-value',
      durationSecs: 1,
      removeBackgroundNoise: true,
      hasIsolatedAudio: true,
      hasIsolatedAudioPreview: true,
      speakerSeparation: {
        voiceId: 'test-value',
        sampleId: 'test-value',
        status: 'not_started',
        speakers: { key: { speakerId: 'test-value', durationSecs: 1 } },
        selectedSpeakerIds: ['test-value'],
      },
      trimStart: 1,
    } as never;
    const wire = voiceSampleRequest.jsonOrThrow(value);
    const roundTripped = voiceSampleResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
