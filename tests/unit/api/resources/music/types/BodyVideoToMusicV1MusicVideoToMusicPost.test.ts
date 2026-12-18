import { describe, it, expect } from '@jest/globals';
import {
  bodyVideoToMusicV1MusicVideoToMusicPost,
  bodyVideoToMusicV1MusicVideoToMusicPostRequest,
  bodyVideoToMusicV1MusicVideoToMusicPostResponse,
} from '../../../../../../src/api/resources/music/types/BodyVideoToMusicV1MusicVideoToMusicPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyVideoToMusicV1MusicVideoToMusicPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      videos: [new ArrayBuffer(0)],
      description: 'test-value',
      tags: ['test-value'],
      modelId: 'music_v1',
      addSfx: true,
      separateTracks: true,
      useAudioAsReference: true,
      finetuneId: 'test-value',
      finetuneStrength: 1,
      signWithC2Pa: true,
    } as never;
    const wire = bodyVideoToMusicV1MusicVideoToMusicPostRequest.jsonOrThrow(value);
    const roundTripped = bodyVideoToMusicV1MusicVideoToMusicPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      videos: [new ArrayBuffer(0)],
      tags: ['test-value'],
      modelId: 'music_v1',
      addSfx: true,
      separateTracks: true,
      useAudioAsReference: true,
      finetuneId: 'test-value',
      finetuneStrength: 1,
      signWithC2Pa: true,
    } as never;
    const wire = bodyVideoToMusicV1MusicVideoToMusicPostRequest.jsonOrThrow(value);
    const roundTripped = bodyVideoToMusicV1MusicVideoToMusicPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit tags', () => {
    const value = {
      videos: [new ArrayBuffer(0)],
      description: 'test-value',
      modelId: 'music_v1',
      addSfx: true,
      separateTracks: true,
      useAudioAsReference: true,
      finetuneId: 'test-value',
      finetuneStrength: 1,
      signWithC2Pa: true,
    } as never;
    const wire = bodyVideoToMusicV1MusicVideoToMusicPostRequest.jsonOrThrow(value);
    const roundTripped = bodyVideoToMusicV1MusicVideoToMusicPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit modelId', () => {
    const value = {
      videos: [new ArrayBuffer(0)],
      description: 'test-value',
      tags: ['test-value'],
      addSfx: true,
      separateTracks: true,
      useAudioAsReference: true,
      finetuneId: 'test-value',
      finetuneStrength: 1,
      signWithC2Pa: true,
    } as never;
    const wire = bodyVideoToMusicV1MusicVideoToMusicPostRequest.jsonOrThrow(value);
    const roundTripped = bodyVideoToMusicV1MusicVideoToMusicPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit addSfx', () => {
    const value = {
      videos: [new ArrayBuffer(0)],
      description: 'test-value',
      tags: ['test-value'],
      modelId: 'music_v1',
      separateTracks: true,
      useAudioAsReference: true,
      finetuneId: 'test-value',
      finetuneStrength: 1,
      signWithC2Pa: true,
    } as never;
    const wire = bodyVideoToMusicV1MusicVideoToMusicPostRequest.jsonOrThrow(value);
    const roundTripped = bodyVideoToMusicV1MusicVideoToMusicPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit separateTracks', () => {
    const value = {
      videos: [new ArrayBuffer(0)],
      description: 'test-value',
      tags: ['test-value'],
      modelId: 'music_v1',
      addSfx: true,
      useAudioAsReference: true,
      finetuneId: 'test-value',
      finetuneStrength: 1,
      signWithC2Pa: true,
    } as never;
    const wire = bodyVideoToMusicV1MusicVideoToMusicPostRequest.jsonOrThrow(value);
    const roundTripped = bodyVideoToMusicV1MusicVideoToMusicPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit useAudioAsReference', () => {
    const value = {
      videos: [new ArrayBuffer(0)],
      description: 'test-value',
      tags: ['test-value'],
      modelId: 'music_v1',
      addSfx: true,
      separateTracks: true,
      finetuneId: 'test-value',
      finetuneStrength: 1,
      signWithC2Pa: true,
    } as never;
    const wire = bodyVideoToMusicV1MusicVideoToMusicPostRequest.jsonOrThrow(value);
    const roundTripped = bodyVideoToMusicV1MusicVideoToMusicPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit finetuneId', () => {
    const value = {
      videos: [new ArrayBuffer(0)],
      description: 'test-value',
      tags: ['test-value'],
      modelId: 'music_v1',
      addSfx: true,
      separateTracks: true,
      useAudioAsReference: true,
      finetuneStrength: 1,
      signWithC2Pa: true,
    } as never;
    const wire = bodyVideoToMusicV1MusicVideoToMusicPostRequest.jsonOrThrow(value);
    const roundTripped = bodyVideoToMusicV1MusicVideoToMusicPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit finetuneStrength', () => {
    const value = {
      videos: [new ArrayBuffer(0)],
      description: 'test-value',
      tags: ['test-value'],
      modelId: 'music_v1',
      addSfx: true,
      separateTracks: true,
      useAudioAsReference: true,
      finetuneId: 'test-value',
      signWithC2Pa: true,
    } as never;
    const wire = bodyVideoToMusicV1MusicVideoToMusicPostRequest.jsonOrThrow(value);
    const roundTripped = bodyVideoToMusicV1MusicVideoToMusicPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit signWithC2Pa', () => {
    const value = {
      videos: [new ArrayBuffer(0)],
      description: 'test-value',
      tags: ['test-value'],
      modelId: 'music_v1',
      addSfx: true,
      separateTracks: true,
      useAudioAsReference: true,
      finetuneId: 'test-value',
      finetuneStrength: 1,
    } as never;
    const wire = bodyVideoToMusicV1MusicVideoToMusicPostRequest.jsonOrThrow(value);
    const roundTripped = bodyVideoToMusicV1MusicVideoToMusicPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
