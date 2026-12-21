import { describe, it, expect } from '@jest/globals';
import {
  mergedOutcome,
  mergedOutcomeRequest,
  mergedOutcomeResponse,
} from '../../../../src/api/types/MergedOutcome';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('MergedOutcome', () => {
  it('round-trips fully populated', () => {
    const value = { versionId: 'test-value', at: 1, byUserId: 'test-value' } as never;
    const wire = mergedOutcomeRequest.jsonOrThrow(value);
    const roundTripped = mergedOutcomeResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string versionId', () => {
    const value = { versionId: 42, at: 1, byUserId: 'test-value' } as unknown;
    expect(() => mergedOutcomeRequest.jsonOrThrow(value)).toThrow();
  });
});
