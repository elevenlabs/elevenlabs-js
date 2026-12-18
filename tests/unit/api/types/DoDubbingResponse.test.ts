import { describe, it, expect } from '@jest/globals';
import {
  doDubbingResponse,
  doDubbingResponseRequest,
  doDubbingResponseResponse,
} from '../../../../src/api/types/DoDubbingResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('DoDubbingResponse', () => {
  it('round-trips fully populated', () => {
    const value = { dubbingId: 'test-value', expectedDurationSec: 1 } as never;
    const wire = doDubbingResponseRequest.jsonOrThrow(value);
    const roundTripped = doDubbingResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string dubbingId', () => {
    const value = { dubbingId: 42, expectedDurationSec: 1 } as unknown;
    expect(() => doDubbingResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
