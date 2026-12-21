import { describe, it, expect } from '@jest/globals';
import {
  workspaceServiceAccountListResponseModel,
  workspaceServiceAccountListResponseModelRequest,
  workspaceServiceAccountListResponseModelResponse,
} from '../../../../src/api/types/WorkspaceServiceAccountListResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkspaceServiceAccountListResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      serviceAccounts: [
        {
          serviceAccountUserId: 'test-value',
          name: 'test-value',
          createdAtUnix: 1,
          apiKeys: [
            {
              name: 'test-value',
              hint: 'test-value',
              keyId: 'test-value',
              serviceAccountUserId: 'test-value',
              createdAtUnix: 1,
              isDisabled: true,
              characterLimit: 1,
              characterCount: 1,
              hashedXiApiKey: 'test-value',
              allowedIps: ['test-value'],
              thirdPartyDisableAllowed: true,
              expiresAtUnix: 1,
            },
          ],
          defaultSharingGroups: [
            {
              group: {
                name: 'test-value',
                id: 'test-value',
                members: ['test-value'],
                permissions: ['text_to_speech'],
                characterCount: 1,
                isScimSynced: true,
                scimFrozen: true,
              },
              permissionLevel: 'admin',
            },
          ],
        },
      ],
    } as never;
    const wire = workspaceServiceAccountListResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceServiceAccountListResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
