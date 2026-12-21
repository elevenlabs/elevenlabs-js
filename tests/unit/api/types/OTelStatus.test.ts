import { describe, it, expect } from '@jest/globals';
import {
  oTelStatus,
  oTelStatusRequest,
  oTelStatusResponse,
} from '../../../../src/api/types/OTelStatus';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('OTelStatus', () => {
  it('round-trips fully populated', () => {
    const value = { code: 1, message: 'test-value' } as never;
    const wire = oTelStatusRequest.jsonOrThrow(value);
    const roundTripped = oTelStatusResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit message', () => {
    const value = { code: 1 } as never;
    const wire = oTelStatusRequest.jsonOrThrow(value);
    const roundTripped = oTelStatusResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric code', () => {
    const value = { code: 'not-a-number', message: 'test-value' } as unknown;
    expect(() => oTelStatusRequest.jsonOrThrow(value)).toThrow();
  });
});
