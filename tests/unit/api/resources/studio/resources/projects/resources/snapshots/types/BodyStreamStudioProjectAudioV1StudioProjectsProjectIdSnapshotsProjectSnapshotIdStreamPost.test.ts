import { describe, it, expect } from '@jest/globals';
import {
  bodyStreamStudioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPost,
  studioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPostRequest,
  projectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPostResponse,
} from '../../../../../../../../../../src/api/resources/studio/resources/projects/resources/snapshots/types/BodyStreamStudioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyStreamStudioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPost', () => {
  it('round-trips fully populated', () => {
    const value = { convertToMpeg: true } as never;
    const wire =
      studioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      projectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit convertToMpeg', () => {
    const value = {} as never;
    const wire =
      studioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      projectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
});
