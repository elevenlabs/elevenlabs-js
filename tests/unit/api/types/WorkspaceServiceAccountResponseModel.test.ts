import { describe, it, expect } from '@jest/globals';
import {
  workspaceServiceAccountResponseModel,
  workspaceServiceAccountResponseModelRequest,
  workspaceServiceAccountResponseModelResponse,
} from '../../../../src/api/types/WorkspaceServiceAccountResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkspaceServiceAccountResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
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
    } as never;
    const wire = workspaceServiceAccountResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceServiceAccountResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit createdAtUnix', () => {
    const value = {
      serviceAccountUserId: 'test-value',
      name: 'test-value',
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
    } as never;
    const wire = workspaceServiceAccountResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceServiceAccountResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit defaultSharingGroups', () => {
    const value = {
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
    const wire = workspaceServiceAccountResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceServiceAccountResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string serviceAccountUserId', () => {
    const value = {
      serviceAccountUserId: 42,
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
    } as unknown;
    expect(() => workspaceServiceAccountResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
