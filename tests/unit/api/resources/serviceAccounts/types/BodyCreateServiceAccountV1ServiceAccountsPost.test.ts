import { describe, it, expect } from '@jest/globals';
import {
  bodyCreateServiceAccountV1ServiceAccountsPost,
  bodyCreateServiceAccountV1ServiceAccountsPostRequest,
  bodyCreateServiceAccountV1ServiceAccountsPostResponse,
} from '../../../../../../src/api/resources/serviceAccounts/types/BodyCreateServiceAccountV1ServiceAccountsPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyCreateServiceAccountV1ServiceAccountsPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      defaultSharingGroups: [{ groupId: 'test-value', permissionLevel: 'admin' }],
    } as never;
    const wire = bodyCreateServiceAccountV1ServiceAccountsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateServiceAccountV1ServiceAccountsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit defaultSharingGroups', () => {
    const value = { name: 'test-value' } as never;
    const wire = bodyCreateServiceAccountV1ServiceAccountsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateServiceAccountV1ServiceAccountsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      name: 42,
      defaultSharingGroups: [{ groupId: 'test-value', permissionLevel: 'admin' }],
    } as unknown;
    expect(() => bodyCreateServiceAccountV1ServiceAccountsPostRequest.jsonOrThrow(value)).toThrow();
  });
});
