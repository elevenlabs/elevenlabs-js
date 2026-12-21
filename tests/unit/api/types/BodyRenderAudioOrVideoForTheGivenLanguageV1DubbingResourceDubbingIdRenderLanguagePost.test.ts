import { describe, it, expect } from '@jest/globals';
import {
  bodyRenderAudioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePost,
  audioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePostRequest,
  audioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePostResponse,
} from '../../../../src/api/types/BodyRenderAudioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyRenderAudioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePost', () => {
  it('round-trips fully populated', () => {
    const value = { renderType: 'mp4', normalizeVolume: true } as never;
    const wire =
      audioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      audioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit normalizeVolume', () => {
    const value = { renderType: 'mp4' } as never;
    const wire =
      audioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      audioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
});
