import { describe, it, expect } from '@jest/globals';
import {
  chapterSnapshotExtendedResponseModel,
  chapterSnapshotExtendedResponseModelRequest,
  chapterSnapshotExtendedResponseModelResponse,
} from '../../../../src/api/types/ChapterSnapshotExtendedResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ChapterSnapshotExtendedResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      chapterSnapshotId: 'test-value',
      projectId: 'test-value',
      chapterId: 'test-value',
      createdAtUnix: 1,
      name: 'test-value',
      characterAlignments: [
        {
          characters: ['test-value'],
          characterStartTimesSeconds: [1],
          characterEndTimesSeconds: [1],
        },
      ],
    } as never;
    const wire = chapterSnapshotExtendedResponseModelRequest.jsonOrThrow(value);
    const roundTripped = chapterSnapshotExtendedResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string chapterSnapshotId', () => {
    const value = {
      chapterSnapshotId: 42,
      projectId: 'test-value',
      chapterId: 'test-value',
      createdAtUnix: 1,
      name: 'test-value',
      characterAlignments: [
        {
          characters: ['test-value'],
          characterStartTimesSeconds: [1],
          characterEndTimesSeconds: [1],
        },
      ],
    } as unknown;
    expect(() => chapterSnapshotExtendedResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
