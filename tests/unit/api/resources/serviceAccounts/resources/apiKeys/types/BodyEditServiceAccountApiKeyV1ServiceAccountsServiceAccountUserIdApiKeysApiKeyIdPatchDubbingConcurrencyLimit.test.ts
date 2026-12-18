import { describe, it, expect } from '@jest/globals';
import {
  bodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchDubbingConcurrencyLimit,
  serviceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchDubbingConcurrencyLimitRequest,
  serviceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchDubbingConcurrencyLimitResponse,
} from '../../../../../../../../src/api/resources/serviceAccounts/resources/apiKeys/types/BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchDubbingConcurrencyLimit';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchDubbingConcurrencyLimit', () => {
  it('accepts branch: 0', () => {
    const value = 1 as never;
    expect(() =>
      serviceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchDubbingConcurrencyLimitResponse.parseOrThrow(
        serviceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchDubbingConcurrencyLimitRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
  it('accepts branch: DubbingConcurrencyLimit2', () => {
    const value = 'clear' as never;
    expect(() =>
      serviceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchDubbingConcurrencyLimitResponse.parseOrThrow(
        serviceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchDubbingConcurrencyLimitRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
});
