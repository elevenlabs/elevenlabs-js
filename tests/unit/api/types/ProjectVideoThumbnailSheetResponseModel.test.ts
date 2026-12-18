import { describe, it, expect } from '@jest/globals';
import {
  projectVideoThumbnailSheetResponseModel,
  projectVideoThumbnailSheetResponseModelRequest,
  projectVideoThumbnailSheetResponseModelResponse,
} from '../../../../src/api/types/ProjectVideoThumbnailSheetResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ProjectVideoThumbnailSheetResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      startThumbnailIndex: 1,
      thumbnailCount: 1,
      signedCloudUrl: 'test-value',
    } as never;
    const wire = projectVideoThumbnailSheetResponseModelRequest.jsonOrThrow(value);
    const roundTripped = projectVideoThumbnailSheetResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric startThumbnailIndex', () => {
    const value = {
      startThumbnailIndex: 'not-a-number',
      thumbnailCount: 1,
      signedCloudUrl: 'test-value',
    } as unknown;
    expect(() => projectVideoThumbnailSheetResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
