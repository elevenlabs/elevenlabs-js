import { describe, it, expect } from '@jest/globals';
import {
  openAiAudioInputConfigOutput,
  openAiAudioInputConfigOutputRequest,
  openAiAudioInputConfigOutputResponse,
} from '../../../../src/api/types/OpenAiAudioInputConfigOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('OpenAiAudioInputConfigOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      format: { type: 'audio/pcm', rate: 1 },
      transcription: { language: 'test-value' },
      turnDetection: {
        type: 'semantic_vad',
        eagerness: 'low',
        createResponse: true,
        interruptResponse: true,
        threshold: 1,
        prefixPaddingMs: 1,
        silenceDurationMs: 1,
        turnTimeout: 1,
      },
      pacing: 'realtime',
    } as never;
    const wire = openAiAudioInputConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = openAiAudioInputConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit format', () => {
    const value = {
      transcription: { language: 'test-value' },
      turnDetection: {
        type: 'semantic_vad',
        eagerness: 'low',
        createResponse: true,
        interruptResponse: true,
        threshold: 1,
        prefixPaddingMs: 1,
        silenceDurationMs: 1,
        turnTimeout: 1,
      },
      pacing: 'realtime',
    } as never;
    const wire = openAiAudioInputConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = openAiAudioInputConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit transcription', () => {
    const value = {
      format: { type: 'audio/pcm', rate: 1 },
      turnDetection: {
        type: 'semantic_vad',
        eagerness: 'low',
        createResponse: true,
        interruptResponse: true,
        threshold: 1,
        prefixPaddingMs: 1,
        silenceDurationMs: 1,
        turnTimeout: 1,
      },
      pacing: 'realtime',
    } as never;
    const wire = openAiAudioInputConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = openAiAudioInputConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit turnDetection', () => {
    const value = {
      format: { type: 'audio/pcm', rate: 1 },
      transcription: { language: 'test-value' },
      pacing: 'realtime',
    } as never;
    const wire = openAiAudioInputConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = openAiAudioInputConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pacing', () => {
    const value = {
      format: { type: 'audio/pcm', rate: 1 },
      transcription: { language: 'test-value' },
      turnDetection: {
        type: 'semantic_vad',
        eagerness: 'low',
        createResponse: true,
        interruptResponse: true,
        threshold: 1,
        prefixPaddingMs: 1,
        silenceDurationMs: 1,
        turnTimeout: 1,
      },
    } as never;
    const wire = openAiAudioInputConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = openAiAudioInputConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
