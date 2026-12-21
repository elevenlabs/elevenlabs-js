import { describe, it, expect } from '@jest/globals';
import {
  segmentMigrationResponse,
  segmentMigrationResponseRequest,
  segmentMigrationResponseResponse,
} from '../../../../src/api/types/SegmentMigrationResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SegmentMigrationResponse', () => {
  it('round-trips fully populated', () => {
    const value = { version: 1 } as never;
    const wire = segmentMigrationResponseRequest.jsonOrThrow(value);
    const roundTripped = segmentMigrationResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric version', () => {
    const value = { version: 'not-a-number' } as unknown;
    expect(() => segmentMigrationResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
