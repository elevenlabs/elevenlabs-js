import { describe, it, expect } from '@jest/globals';
import {
  listCustomerFacingAgentsParams,
  listCustomerFacingAgentsParamsRequest,
  listCustomerFacingAgentsParamsResponse,
} from '../../../../src/api/types/ListCustomerFacingAgentsParams';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ListCustomerFacingAgentsParams', () => {
  it('round-trips fully populated', () => {
    const value = { smbToolType: 'list_customer_facing_agents' } as never;
    const wire = listCustomerFacingAgentsParamsRequest.jsonOrThrow(value);
    const roundTripped = listCustomerFacingAgentsParamsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit smbToolType', () => {
    const value = {} as never;
    const wire = listCustomerFacingAgentsParamsRequest.jsonOrThrow(value);
    const roundTripped = listCustomerFacingAgentsParamsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
