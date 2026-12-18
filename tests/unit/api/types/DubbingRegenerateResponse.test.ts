import { describe, it, expect } from '@jest/globals';
import {
  dubbingRegenerateResponse,
  dubbingRegenerateResponseRequest,
  dubbingRegenerateResponseResponse,
} from '../../../../src/api/types/DubbingRegenerateResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('DubbingRegenerateResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      regeneratedSegmentIds: ['test-value'],
      regeneratedSeconds: 1,
      chargedSeconds: 1,
      freeRegenerationSecondsRemaining: 1,
    } as never;
    const wire = dubbingRegenerateResponseRequest.jsonOrThrow(value);
    const roundTripped = dubbingRegenerateResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric regeneratedSeconds', () => {
    const value = {
      regeneratedSegmentIds: ['test-value'],
      regeneratedSeconds: 'not-a-number',
      chargedSeconds: 1,
      freeRegenerationSecondsRemaining: 1,
    } as unknown;
    expect(() => dubbingRegenerateResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
