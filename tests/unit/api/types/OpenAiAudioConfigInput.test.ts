import { describe, it, expect } from '@jest/globals';
import {
  openAiAudioConfigInput,
  openAiAudioConfigInputRequest,
  openAiAudioConfigInputResponse,
} from '../../../../src/api/types/OpenAiAudioConfigInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('OpenAiAudioConfigInput', () => {
  it('round-trips fully populated', () => {
    const value = {
      input: {
        format: { rate: 1 },
        transcription: { language: 'test-value' },
        turnDetection: {
          createResponse: true,
          interruptResponse: true,
          threshold: 1,
          prefixPaddingMs: 1,
          silenceDurationMs: 1,
          turnTimeout: 1,
        },
        pacing: 'realtime',
      },
      output: { format: {}, voice: 'test-value' },
    } as never;
    const wire = openAiAudioConfigInputRequest.jsonOrThrow(value);
    const roundTripped = openAiAudioConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit input', () => {
    const value = { output: { format: {}, voice: 'test-value' } } as never;
    const wire = openAiAudioConfigInputRequest.jsonOrThrow(value);
    const roundTripped = openAiAudioConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit output', () => {
    const value = {
      input: {
        format: { rate: 1 },
        transcription: { language: 'test-value' },
        turnDetection: {
          createResponse: true,
          interruptResponse: true,
          threshold: 1,
          prefixPaddingMs: 1,
          silenceDurationMs: 1,
          turnTimeout: 1,
        },
        pacing: 'realtime',
      },
    } as never;
    const wire = openAiAudioConfigInputRequest.jsonOrThrow(value);
    const roundTripped = openAiAudioConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
