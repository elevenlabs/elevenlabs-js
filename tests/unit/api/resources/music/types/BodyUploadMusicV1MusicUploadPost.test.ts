import { describe, it, expect } from '@jest/globals';
import {
  bodyUploadMusicV1MusicUploadPost,
  bodyUploadMusicV1MusicUploadPostRequest,
  bodyUploadMusicV1MusicUploadPostResponse,
} from '../../../../../../src/api/resources/music/types/BodyUploadMusicV1MusicUploadPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyUploadMusicV1MusicUploadPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      file: new ArrayBuffer(0),
      extractCompositionPlan: true,
      withTimestamps: true,
      withWaveformVisual: true,
    } as never;
    const wire = bodyUploadMusicV1MusicUploadPostRequest.jsonOrThrow(value);
    const roundTripped = bodyUploadMusicV1MusicUploadPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit extractCompositionPlan', () => {
    const value = {
      file: new ArrayBuffer(0),
      withTimestamps: true,
      withWaveformVisual: true,
    } as never;
    const wire = bodyUploadMusicV1MusicUploadPostRequest.jsonOrThrow(value);
    const roundTripped = bodyUploadMusicV1MusicUploadPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit withTimestamps', () => {
    const value = {
      file: new ArrayBuffer(0),
      extractCompositionPlan: true,
      withWaveformVisual: true,
    } as never;
    const wire = bodyUploadMusicV1MusicUploadPostRequest.jsonOrThrow(value);
    const roundTripped = bodyUploadMusicV1MusicUploadPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit withWaveformVisual', () => {
    const value = {
      file: new ArrayBuffer(0),
      extractCompositionPlan: true,
      withTimestamps: true,
    } as never;
    const wire = bodyUploadMusicV1MusicUploadPostRequest.jsonOrThrow(value);
    const roundTripped = bodyUploadMusicV1MusicUploadPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
