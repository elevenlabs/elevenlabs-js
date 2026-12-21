import { describe, it, expect } from '@jest/globals';
import {
  finalOutput,
  finalOutputRequest,
  finalOutputResponse,
} from '../../../../src/api/types/FinalOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('FinalOutput', () => {
  it('round-trips fully populated', () => {
    const value = { isFinal: true } as never;
    const wire = finalOutputRequest.jsonOrThrow(value);
    const roundTripped = finalOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isFinal', () => {
    const value = {} as never;
    const wire = finalOutputRequest.jsonOrThrow(value);
    const roundTripped = finalOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
