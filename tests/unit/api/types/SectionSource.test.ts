import { describe, it, expect } from '@jest/globals';
import {
  sectionSource,
  sectionSourceRequest,
  sectionSourceResponse,
} from '../../../../src/api/types/SectionSource';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SectionSource', () => {
  it('round-trips fully populated', () => {
    const value = {
      songId: 'test-value',
      range: { startMs: 1, endMs: 1 },
      negativeRanges: [{ startMs: 1, endMs: 1 }],
    } as never;
    const wire = sectionSourceRequest.jsonOrThrow(value);
    const roundTripped = sectionSourceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit negativeRanges', () => {
    const value = { songId: 'test-value', range: { startMs: 1, endMs: 1 } } as never;
    const wire = sectionSourceRequest.jsonOrThrow(value);
    const roundTripped = sectionSourceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string songId', () => {
    const value = {
      songId: 42,
      range: { startMs: 1, endMs: 1 },
      negativeRanges: [{ startMs: 1, endMs: 1 }],
    } as unknown;
    expect(() => sectionSourceRequest.jsonOrThrow(value)).toThrow();
  });
});
