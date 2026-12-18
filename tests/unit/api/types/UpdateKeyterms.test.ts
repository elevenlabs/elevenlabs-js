import { describe, it, expect } from '@jest/globals';
import {
  updateKeyterms,
  updateKeytermsRequest,
  updateKeytermsResponse,
} from '../../../../src/api/types/UpdateKeyterms';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UpdateKeyterms', () => {
  it('round-trips fully populated', () => {
    const value = { messageType: 'update_keyterms', keyterms: ['test-value'] } as never;
    const wire = updateKeytermsRequest.jsonOrThrow(value);
    const roundTripped = updateKeytermsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
