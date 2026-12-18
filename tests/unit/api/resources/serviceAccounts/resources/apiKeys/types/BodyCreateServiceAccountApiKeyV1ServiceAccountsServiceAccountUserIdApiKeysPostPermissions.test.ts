import { describe, it, expect } from '@jest/globals';
import {
  bodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissions,
  accountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissionsRequest,
  accountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissionsResponse,
} from '../../../../../../../../src/api/resources/serviceAccounts/resources/apiKeys/types/BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissions';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissions', () => {
  it('accepts branch: 0', () => {
    const value = ['text_to_speech'] as never;
    expect(() =>
      accountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissionsResponse.parseOrThrow(
        accountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissionsRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
  it('accepts branch: Permissions21', () => {
    const value = 'all' as never;
    expect(() =>
      accountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissionsResponse.parseOrThrow(
        accountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissionsRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
});
