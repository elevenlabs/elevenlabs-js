import { describe, it, expect } from '@jest/globals';
import {
  segmentCreateResponse,
  segmentCreateResponseRequest,
  segmentCreateResponseResponse,
} from '../../../../src/api/types/SegmentCreateResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SegmentCreateResponse', () => {
  it('round-trips fully populated', () => {
    const value = { version: 1, newSegment: 'test-value' } as never;
    const wire = segmentCreateResponseRequest.jsonOrThrow(value);
    const roundTripped = segmentCreateResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric version', () => {
    const value = { version: 'not-a-number', newSegment: 'test-value' } as unknown;
    expect(() => segmentCreateResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
