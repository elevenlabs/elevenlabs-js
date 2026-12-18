import { describe, it, expect } from '@jest/globals';
import {
  segmentSubtitleFrame,
  segmentSubtitleFrameRequest,
  segmentSubtitleFrameResponse,
} from '../../../../src/api/types/SegmentSubtitleFrame';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SegmentSubtitleFrame', () => {
  it('round-trips fully populated', () => {
    const value = { startTime: 1, endTime: 1, lines: ['test-value'] } as never;
    const wire = segmentSubtitleFrameRequest.jsonOrThrow(value);
    const roundTripped = segmentSubtitleFrameResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric startTime', () => {
    const value = { startTime: 'not-a-number', endTime: 1, lines: ['test-value'] } as unknown;
    expect(() => segmentSubtitleFrameRequest.jsonOrThrow(value)).toThrow();
  });
});
