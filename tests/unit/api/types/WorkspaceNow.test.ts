import { describe, it, expect } from '@jest/globals';
import {
  workspaceNow,
  workspaceNowRequest,
  workspaceNowResponse,
} from '../../../../src/api/types/WorkspaceNow';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkspaceNow', () => {
  it('round-trips fully populated', () => {
    const value = {
      today: { year: 2026, month: 1, day: 1 },
      hour: 0,
      minute: 0,
      fetchedAtMs: 1,
    } as never;
    const wire = workspaceNowRequest.jsonOrThrow(value);
    const roundTripped = workspaceNowResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric hour', () => {
    const value = {
      today: { year: 2026, month: 1, day: 1 },
      hour: 'not-a-number',
      minute: 0,
      fetchedAtMs: 1,
    } as unknown;
    expect(() => workspaceNowRequest.jsonOrThrow(value)).toThrow();
  });
});
