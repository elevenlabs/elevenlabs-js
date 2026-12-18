import { describe, it, expect } from '@jest/globals';
import {
  bodyCreateMusicFinetuneV1MusicFinetunesPost,
  bodyCreateMusicFinetuneV1MusicFinetunesPostRequest,
  bodyCreateMusicFinetuneV1MusicFinetunesPostResponse,
} from '../../../../../../../../src/api/resources/music/resources/finetunes/types/BodyCreateMusicFinetuneV1MusicFinetunesPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyCreateMusicFinetuneV1MusicFinetunesPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      primaryGenre: 'test-value',
      files: [new ArrayBuffer(0)],
      tags: ['test-value'],
      visibility: 'private',
      modelId: 'music_v1',
    } as never;
    const wire = bodyCreateMusicFinetuneV1MusicFinetunesPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateMusicFinetuneV1MusicFinetunesPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit files', () => {
    const value = {
      name: 'test-value',
      primaryGenre: 'test-value',
      tags: ['test-value'],
      visibility: 'private',
      modelId: 'music_v1',
    } as never;
    const wire = bodyCreateMusicFinetuneV1MusicFinetunesPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateMusicFinetuneV1MusicFinetunesPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit tags', () => {
    const value = {
      name: 'test-value',
      primaryGenre: 'test-value',
      files: [new ArrayBuffer(0)],
      visibility: 'private',
      modelId: 'music_v1',
    } as never;
    const wire = bodyCreateMusicFinetuneV1MusicFinetunesPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateMusicFinetuneV1MusicFinetunesPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit visibility', () => {
    const value = {
      name: 'test-value',
      primaryGenre: 'test-value',
      files: [new ArrayBuffer(0)],
      tags: ['test-value'],
      modelId: 'music_v1',
    } as never;
    const wire = bodyCreateMusicFinetuneV1MusicFinetunesPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateMusicFinetuneV1MusicFinetunesPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit modelId', () => {
    const value = {
      name: 'test-value',
      primaryGenre: 'test-value',
      files: [new ArrayBuffer(0)],
      tags: ['test-value'],
      visibility: 'private',
    } as never;
    const wire = bodyCreateMusicFinetuneV1MusicFinetunesPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateMusicFinetuneV1MusicFinetunesPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      name: 42,
      primaryGenre: 'test-value',
      files: [new ArrayBuffer(0)],
      tags: ['test-value'],
      visibility: 'private',
      modelId: 'music_v1',
    } as unknown;
    expect(() => bodyCreateMusicFinetuneV1MusicFinetunesPostRequest.jsonOrThrow(value)).toThrow();
  });
});
