import { describe, it, expect } from '@jest/globals';
import {
  regionConfigRequest,
  regionConfigRequestRequest,
  regionConfigRequestResponse,
} from '../../../../src/api/types/RegionConfigRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('RegionConfigRequest', () => {
  it('round-trips fully populated', () => {
    const value = { regionId: 'us1', token: 'test-value', edgeLocation: 'ashburn' } as never;
    const wire = regionConfigRequestRequest.jsonOrThrow(value);
    const roundTripped = regionConfigRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string token', () => {
    const value = { regionId: 'us1', token: 42, edgeLocation: 'ashburn' } as unknown;
    expect(() => regionConfigRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
