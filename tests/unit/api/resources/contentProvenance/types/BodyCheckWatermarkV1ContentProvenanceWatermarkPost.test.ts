import { describe, it, expect } from '@jest/globals';
import {
  bodyCheckWatermarkV1ContentProvenanceWatermarkPost,
  bodyCheckWatermarkV1ContentProvenanceWatermarkPostRequest,
  bodyCheckWatermarkV1ContentProvenanceWatermarkPostResponse,
} from '../../../../../../src/api/resources/contentProvenance/types/BodyCheckWatermarkV1ContentProvenanceWatermarkPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyCheckWatermarkV1ContentProvenanceWatermarkPost', () => {
  it('round-trips fully populated', () => {
    const value = { file: new ArrayBuffer(0), version: 'test-value' } as never;
    const wire = bodyCheckWatermarkV1ContentProvenanceWatermarkPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCheckWatermarkV1ContentProvenanceWatermarkPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit version', () => {
    const value = { file: new ArrayBuffer(0) } as never;
    const wire = bodyCheckWatermarkV1ContentProvenanceWatermarkPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCheckWatermarkV1ContentProvenanceWatermarkPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
