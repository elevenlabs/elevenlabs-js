import { describe, it, expect } from '@jest/globals';
import {
  segmentTranslationResponse,
  segmentTranslationResponseRequest,
  segmentTranslationResponseResponse,
} from '../../../../src/api/types/SegmentTranslationResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SegmentTranslationResponse', () => {
  it('round-trips fully populated', () => {
    const value = { version: 1 } as never;
    const wire = segmentTranslationResponseRequest.jsonOrThrow(value);
    const roundTripped = segmentTranslationResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric version', () => {
    const value = { version: 'not-a-number' } as unknown;
    expect(() => segmentTranslationResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
