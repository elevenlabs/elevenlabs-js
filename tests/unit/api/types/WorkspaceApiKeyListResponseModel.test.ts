import { describe, it, expect } from '@jest/globals';
import {
  workspaceApiKeyListResponseModel,
  workspaceApiKeyListResponseModelRequest,
  workspaceApiKeyListResponseModelResponse,
} from '../../../../src/api/types/WorkspaceApiKeyListResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkspaceApiKeyListResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      apiKeys: [
        {
          name: 'test-value',
          hint: 'test-value',
          keyId: 'test-value',
          serviceAccountUserId: 'test-value',
          createdAtUnix: 1,
          isDisabled: true,
          permissions: ['text_to_speech'],
          disableReason: 'trial_ended',
          characterLimit: 1,
          characterCount: 1,
          hashedXiApiKey: 'test-value',
          allowedIps: ['test-value'],
          thirdPartyDisableAllowed: true,
          platformLimits: {},
          expiresAtUnix: 1,
        },
      ],
    } as never;
    const wire = workspaceApiKeyListResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceApiKeyListResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
