import { describe, it, expect } from '@jest/globals';
import {
  projectSnapshotExtendedResponseModel,
  projectSnapshotExtendedResponseModelRequest,
  projectSnapshotExtendedResponseModelResponse,
} from '../../../../src/api/types/ProjectSnapshotExtendedResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ProjectSnapshotExtendedResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      projectSnapshotId: 'test-value',
      projectId: 'test-value',
      createdAtUnix: 1,
      name: 'test-value',
      audioUpload: { key: {} },
      zipUpload: { key: {} },
      characterAlignments: [
        {
          characters: ['test-value'],
          characterStartTimesSeconds: [1],
          characterEndTimesSeconds: [1],
        },
      ],
      audioDurationSecs: 1,
    } as never;
    const wire = projectSnapshotExtendedResponseModelRequest.jsonOrThrow(value);
    const roundTripped = projectSnapshotExtendedResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit audioUpload', () => {
    const value = {
      projectSnapshotId: 'test-value',
      projectId: 'test-value',
      createdAtUnix: 1,
      name: 'test-value',
      zipUpload: { key: {} },
      characterAlignments: [
        {
          characters: ['test-value'],
          characterStartTimesSeconds: [1],
          characterEndTimesSeconds: [1],
        },
      ],
      audioDurationSecs: 1,
    } as never;
    const wire = projectSnapshotExtendedResponseModelRequest.jsonOrThrow(value);
    const roundTripped = projectSnapshotExtendedResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit zipUpload', () => {
    const value = {
      projectSnapshotId: 'test-value',
      projectId: 'test-value',
      createdAtUnix: 1,
      name: 'test-value',
      audioUpload: { key: {} },
      characterAlignments: [
        {
          characters: ['test-value'],
          characterStartTimesSeconds: [1],
          characterEndTimesSeconds: [1],
        },
      ],
      audioDurationSecs: 1,
    } as never;
    const wire = projectSnapshotExtendedResponseModelRequest.jsonOrThrow(value);
    const roundTripped = projectSnapshotExtendedResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string projectSnapshotId', () => {
    const value = {
      projectSnapshotId: 42,
      projectId: 'test-value',
      createdAtUnix: 1,
      name: 'test-value',
      audioUpload: { key: {} },
      zipUpload: { key: {} },
      characterAlignments: [
        {
          characters: ['test-value'],
          characterStartTimesSeconds: [1],
          characterEndTimesSeconds: [1],
        },
      ],
      audioDurationSecs: 1,
    } as unknown;
    expect(() => projectSnapshotExtendedResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
