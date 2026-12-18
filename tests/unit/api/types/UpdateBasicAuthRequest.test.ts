import { describe, it, expect } from '@jest/globals';
import {
  updateBasicAuthRequest,
  updateBasicAuthRequestRequest,
  updateBasicAuthRequestResponse,
} from '../../../../src/api/types/UpdateBasicAuthRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UpdateBasicAuthRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      provider: 'test-value',
      username: 'test-value',
      password: 'test-value',
    } as never;
    const wire = updateBasicAuthRequestRequest.jsonOrThrow(value);
    const roundTripped = updateBasicAuthRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit provider', () => {
    const value = { username: 'test-value', password: 'test-value' } as never;
    const wire = updateBasicAuthRequestRequest.jsonOrThrow(value);
    const roundTripped = updateBasicAuthRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit username', () => {
    const value = { provider: 'test-value', password: 'test-value' } as never;
    const wire = updateBasicAuthRequestRequest.jsonOrThrow(value);
    const roundTripped = updateBasicAuthRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit password', () => {
    const value = { provider: 'test-value', username: 'test-value' } as never;
    const wire = updateBasicAuthRequestRequest.jsonOrThrow(value);
    const roundTripped = updateBasicAuthRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
