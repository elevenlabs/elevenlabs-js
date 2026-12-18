import { describe, it, expect } from '@jest/globals';
import {
  streamingAudioChunkWithTimestampsResponse,
  streamingAudioChunkWithTimestampsResponseRequest,
  streamingAudioChunkWithTimestampsResponseResponse,
} from '../../../../src/api/types/StreamingAudioChunkWithTimestampsResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('StreamingAudioChunkWithTimestampsResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      audioBase64: 'test-value',
      alignment: {
        characters: ['test-value'],
        characterStartTimesSeconds: [1],
        characterEndTimesSeconds: [1],
      },
      normalizedAlignment: {
        characters: ['test-value'],
        characterStartTimesSeconds: [1],
        characterEndTimesSeconds: [1],
      },
    } as never;
    const wire = streamingAudioChunkWithTimestampsResponseRequest.jsonOrThrow(value);
    const roundTripped = streamingAudioChunkWithTimestampsResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit alignment', () => {
    const value = {
      audioBase64: 'test-value',
      normalizedAlignment: {
        characters: ['test-value'],
        characterStartTimesSeconds: [1],
        characterEndTimesSeconds: [1],
      },
    } as never;
    const wire = streamingAudioChunkWithTimestampsResponseRequest.jsonOrThrow(value);
    const roundTripped = streamingAudioChunkWithTimestampsResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit normalizedAlignment', () => {
    const value = {
      audioBase64: 'test-value',
      alignment: {
        characters: ['test-value'],
        characterStartTimesSeconds: [1],
        characterEndTimesSeconds: [1],
      },
    } as never;
    const wire = streamingAudioChunkWithTimestampsResponseRequest.jsonOrThrow(value);
    const roundTripped = streamingAudioChunkWithTimestampsResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string audioBase64', () => {
    const value = {
      audioBase64: 42,
      alignment: {
        characters: ['test-value'],
        characterStartTimesSeconds: [1],
        characterEndTimesSeconds: [1],
      },
      normalizedAlignment: {
        characters: ['test-value'],
        characterStartTimesSeconds: [1],
        characterEndTimesSeconds: [1],
      },
    } as unknown;
    expect(() => streamingAudioChunkWithTimestampsResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
