import { describe, it, expect } from '@jest/globals';
import {
  bodyRegenerateDubbingTargetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePost,
  dubbingTargetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePostRequest,
  targetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePostResponse,
} from '../../../../../../../../../../../../src/api/resources/dubbing/resources/project/resources/language/resources/transcript/types/BodyRegenerateDubbingTargetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyRegenerateDubbingTargetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePost', () => {
  it('round-trips fully populated', () => {
    const value = { segmentIds: ['test-value'] } as never;
    const wire =
      dubbingTargetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      targetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit segmentIds', () => {
    const value = {} as never;
    const wire =
      dubbingTargetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      targetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
});
