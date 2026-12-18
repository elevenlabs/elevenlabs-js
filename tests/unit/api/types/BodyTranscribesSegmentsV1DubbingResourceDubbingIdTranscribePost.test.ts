import { describe, it, expect } from '@jest/globals';
import {
  bodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePost,
  bodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePostRequest,
  bodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePostResponse,
} from '../../../../src/api/types/BodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePost', () => {
  it('round-trips fully populated', () => {
    const value = { segments: ['test-value'] } as never;
    const wire =
      bodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
