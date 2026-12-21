import { describe, it, expect } from '@jest/globals';
import {
  musicOutputFormat,
  musicOutputFormatRequest,
  musicOutputFormatResponse,
} from '../../../../src/api/types/MusicOutputFormat';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('MusicOutputFormat', () => {
  it('accepts branch: MusicAllowedOutputFormats', () => {
    const value = 'mp3_22050_32' as never;
    expect(() =>
      musicOutputFormatResponse.parseOrThrow(musicOutputFormatRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: MusicOutputFormat2', () => {
    const value = 'auto' as never;
    expect(() =>
      musicOutputFormatResponse.parseOrThrow(musicOutputFormatRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
});
