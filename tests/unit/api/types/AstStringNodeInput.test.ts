import { describe, it, expect } from '@jest/globals';
import {
  astStringNodeInput,
  astStringNodeInputRequest,
  astStringNodeInputResponse,
} from '../../../../src/api/types/AstStringNodeInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AstStringNodeInput', () => {
  it('round-trips fully populated', () => {
    const value = { value: 'test-value' } as never;
    const wire = astStringNodeInputRequest.jsonOrThrow(value);
    const roundTripped = astStringNodeInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string value', () => {
    const value = { value: 42 } as unknown;
    expect(() => astStringNodeInputRequest.jsonOrThrow(value)).toThrow();
  });
});
