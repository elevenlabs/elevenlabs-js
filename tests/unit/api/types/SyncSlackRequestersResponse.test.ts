import { describe, it, expect } from '@jest/globals';
import {
  syncSlackRequestersResponse,
  syncSlackRequestersResponseRequest,
  syncSlackRequestersResponseResponse,
} from '../../../../src/api/types/SyncSlackRequestersResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SyncSlackRequestersResponse', () => {
  it('round-trips fully populated', () => {
    const value = { createdCount: 1, existingCount: 1, skippedCount: 1 } as never;
    const wire = syncSlackRequestersResponseRequest.jsonOrThrow(value);
    const roundTripped = syncSlackRequestersResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric createdCount', () => {
    const value = { createdCount: 'not-a-number', existingCount: 1, skippedCount: 1 } as unknown;
    expect(() => syncSlackRequestersResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
