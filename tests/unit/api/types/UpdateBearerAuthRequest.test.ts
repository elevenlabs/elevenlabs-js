import { describe, it, expect } from '@jest/globals';
import {
  updateBearerAuthRequest,
  updateBearerAuthRequestRequest,
  updateBearerAuthRequestResponse,
} from '../../../../src/api/types/UpdateBearerAuthRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UpdateBearerAuthRequest', () => {
  it('round-trips fully populated', () => {
    const value = { provider: 'test-value', token: 'test-value' } as never;
    const wire = updateBearerAuthRequestRequest.jsonOrThrow(value);
    const roundTripped = updateBearerAuthRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit provider', () => {
    const value = { token: 'test-value' } as never;
    const wire = updateBearerAuthRequestRequest.jsonOrThrow(value);
    const roundTripped = updateBearerAuthRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit token', () => {
    const value = { provider: 'test-value' } as never;
    const wire = updateBearerAuthRequestRequest.jsonOrThrow(value);
    const roundTripped = updateBearerAuthRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
