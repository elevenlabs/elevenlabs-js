import { describe, it, expect } from '@jest/globals';
import {
  bodyStemSeparationV1MusicStemSeparationPost,
  bodyStemSeparationV1MusicStemSeparationPostRequest,
  bodyStemSeparationV1MusicStemSeparationPostResponse,
} from '../../../../../../src/api/resources/music/types/BodyStemSeparationV1MusicStemSeparationPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyStemSeparationV1MusicStemSeparationPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      file: new ArrayBuffer(0),
      stemVariationId: 'two_stems_v1',
      signWithC2Pa: true,
    } as never;
    const wire = bodyStemSeparationV1MusicStemSeparationPostRequest.jsonOrThrow(value);
    const roundTripped = bodyStemSeparationV1MusicStemSeparationPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit stemVariationId', () => {
    const value = { file: new ArrayBuffer(0), signWithC2Pa: true } as never;
    const wire = bodyStemSeparationV1MusicStemSeparationPostRequest.jsonOrThrow(value);
    const roundTripped = bodyStemSeparationV1MusicStemSeparationPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit signWithC2Pa', () => {
    const value = { file: new ArrayBuffer(0), stemVariationId: 'two_stems_v1' } as never;
    const wire = bodyStemSeparationV1MusicStemSeparationPostRequest.jsonOrThrow(value);
    const roundTripped = bodyStemSeparationV1MusicStemSeparationPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
