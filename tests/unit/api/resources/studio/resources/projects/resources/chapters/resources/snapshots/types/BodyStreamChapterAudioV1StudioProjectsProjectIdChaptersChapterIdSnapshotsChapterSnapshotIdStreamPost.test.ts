import { describe, it, expect } from '@jest/globals';
import {
  bodyStreamChapterAudioV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPost,
  v1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPostRequest,
  v1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPostResponse,
} from '../../../../../../../../../../../../src/api/resources/studio/resources/projects/resources/chapters/resources/snapshots/types/BodyStreamChapterAudioV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyStreamChapterAudioV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPost', () => {
  it('round-trips fully populated', () => {
    const value = { convertToMpeg: true } as never;
    const wire =
      v1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      v1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit convertToMpeg', () => {
    const value = {} as never;
    const wire =
      v1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      v1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
});
