import { describe, it, expect } from '@jest/globals';
import {
  sipTrunkCredentialsRequestModel,
  sipTrunkCredentialsRequestModelRequest,
  sipTrunkCredentialsRequestModelResponse,
} from '../../../../src/api/types/SipTrunkCredentialsRequestModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SipTrunkCredentialsRequestModel', () => {
  it('round-trips fully populated', () => {
    const value = { username: 'test-value', password: 'test-value' } as never;
    const wire = sipTrunkCredentialsRequestModelRequest.jsonOrThrow(value);
    const roundTripped = sipTrunkCredentialsRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit password', () => {
    const value = { username: 'test-value' } as never;
    const wire = sipTrunkCredentialsRequestModelRequest.jsonOrThrow(value);
    const roundTripped = sipTrunkCredentialsRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string username', () => {
    const value = { username: 42, password: 'test-value' } as unknown;
    expect(() => sipTrunkCredentialsRequestModelRequest.jsonOrThrow(value)).toThrow();
  });
});
