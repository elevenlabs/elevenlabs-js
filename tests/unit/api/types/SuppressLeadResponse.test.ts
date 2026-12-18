import { describe, it, expect } from '@jest/globals';
import {
  suppressLeadResponse,
  suppressLeadResponseRequest,
  suppressLeadResponseResponse,
} from '../../../../src/api/types/SuppressLeadResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SuppressLeadResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      campaignId: 'test-value',
      leadId: 'test-value',
      hasCallsInFlight: true,
    } as never;
    const wire = suppressLeadResponseRequest.jsonOrThrow(value);
    const roundTripped = suppressLeadResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string campaignId', () => {
    const value = { campaignId: 42, leadId: 'test-value', hasCallsInFlight: true } as unknown;
    expect(() => suppressLeadResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
