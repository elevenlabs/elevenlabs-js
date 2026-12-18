import { describe, it, expect } from '@jest/globals';
import {
  sipUriDynamicVariableDestinationOutput,
  sipUriDynamicVariableDestinationOutputRequest,
  sipUriDynamicVariableDestinationOutputResponse,
} from '../../../../src/api/types/SipUriDynamicVariableDestinationOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SipUriDynamicVariableDestinationOutput', () => {
  it('round-trips fully populated', () => {
    const value = { destination: 'test-value' } as never;
    const wire = sipUriDynamicVariableDestinationOutputRequest.jsonOrThrow(value);
    const roundTripped = sipUriDynamicVariableDestinationOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string destination', () => {
    const value = { destination: 42 } as unknown;
    expect(() => sipUriDynamicVariableDestinationOutputRequest.jsonOrThrow(value)).toThrow();
  });
});
