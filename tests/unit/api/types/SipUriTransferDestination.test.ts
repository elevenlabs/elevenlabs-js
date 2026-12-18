import { describe, it, expect } from '@jest/globals';
import {
  sipUriTransferDestination,
  sipUriTransferDestinationRequest,
  sipUriTransferDestinationResponse,
} from '../../../../src/api/types/SipUriTransferDestination';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SipUriTransferDestination', () => {
  it('round-trips fully populated', () => {
    const value = { sipUri: 'test-value' } as never;
    const wire = sipUriTransferDestinationRequest.jsonOrThrow(value);
    const roundTripped = sipUriTransferDestinationResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string sipUri', () => {
    const value = { sipUri: 42 } as unknown;
    expect(() => sipUriTransferDestinationRequest.jsonOrThrow(value)).toThrow();
  });
});
