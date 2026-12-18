import { describe, it, expect } from '@jest/globals';
import {
  workspaceApiKeyResponseModel,
  workspaceApiKeyResponseModelRequest,
  workspaceApiKeyResponseModelResponse,
} from '../../../../src/api/types/WorkspaceApiKeyResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkspaceApiKeyResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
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
      platformLimits: {
        credits: { limit: 1, usage: 1 },
        pvc: { limit: 1 },
        concurrency: { limit: 1 },
        dubbingConcurrency: { limit: 1 },
        musicConcurrency: { limit: 1 },
      },
      expiresAtUnix: 1,
    } as never;
    const wire = workspaceApiKeyResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceApiKeyResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit createdAtUnix', () => {
    const value = {
      name: 'test-value',
      hint: 'test-value',
      keyId: 'test-value',
      serviceAccountUserId: 'test-value',
      isDisabled: true,
      permissions: ['text_to_speech'],
      disableReason: 'trial_ended',
      characterLimit: 1,
      characterCount: 1,
      hashedXiApiKey: 'test-value',
      allowedIps: ['test-value'],
      thirdPartyDisableAllowed: true,
      platformLimits: {
        credits: { limit: 1, usage: 1 },
        pvc: { limit: 1 },
        concurrency: { limit: 1 },
        dubbingConcurrency: { limit: 1 },
        musicConcurrency: { limit: 1 },
      },
      expiresAtUnix: 1,
    } as never;
    const wire = workspaceApiKeyResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceApiKeyResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isDisabled', () => {
    const value = {
      name: 'test-value',
      hint: 'test-value',
      keyId: 'test-value',
      serviceAccountUserId: 'test-value',
      createdAtUnix: 1,
      permissions: ['text_to_speech'],
      disableReason: 'trial_ended',
      characterLimit: 1,
      characterCount: 1,
      hashedXiApiKey: 'test-value',
      allowedIps: ['test-value'],
      thirdPartyDisableAllowed: true,
      platformLimits: {
        credits: { limit: 1, usage: 1 },
        pvc: { limit: 1 },
        concurrency: { limit: 1 },
        dubbingConcurrency: { limit: 1 },
        musicConcurrency: { limit: 1 },
      },
      expiresAtUnix: 1,
    } as never;
    const wire = workspaceApiKeyResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceApiKeyResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit permissions', () => {
    const value = {
      name: 'test-value',
      hint: 'test-value',
      keyId: 'test-value',
      serviceAccountUserId: 'test-value',
      createdAtUnix: 1,
      isDisabled: true,
      disableReason: 'trial_ended',
      characterLimit: 1,
      characterCount: 1,
      hashedXiApiKey: 'test-value',
      allowedIps: ['test-value'],
      thirdPartyDisableAllowed: true,
      platformLimits: {
        credits: { limit: 1, usage: 1 },
        pvc: { limit: 1 },
        concurrency: { limit: 1 },
        dubbingConcurrency: { limit: 1 },
        musicConcurrency: { limit: 1 },
      },
      expiresAtUnix: 1,
    } as never;
    const wire = workspaceApiKeyResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceApiKeyResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit disableReason', () => {
    const value = {
      name: 'test-value',
      hint: 'test-value',
      keyId: 'test-value',
      serviceAccountUserId: 'test-value',
      createdAtUnix: 1,
      isDisabled: true,
      permissions: ['text_to_speech'],
      characterLimit: 1,
      characterCount: 1,
      hashedXiApiKey: 'test-value',
      allowedIps: ['test-value'],
      thirdPartyDisableAllowed: true,
      platformLimits: {
        credits: { limit: 1, usage: 1 },
        pvc: { limit: 1 },
        concurrency: { limit: 1 },
        dubbingConcurrency: { limit: 1 },
        musicConcurrency: { limit: 1 },
      },
      expiresAtUnix: 1,
    } as never;
    const wire = workspaceApiKeyResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceApiKeyResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit characterLimit', () => {
    const value = {
      name: 'test-value',
      hint: 'test-value',
      keyId: 'test-value',
      serviceAccountUserId: 'test-value',
      createdAtUnix: 1,
      isDisabled: true,
      permissions: ['text_to_speech'],
      disableReason: 'trial_ended',
      characterCount: 1,
      hashedXiApiKey: 'test-value',
      allowedIps: ['test-value'],
      thirdPartyDisableAllowed: true,
      platformLimits: {
        credits: { limit: 1, usage: 1 },
        pvc: { limit: 1 },
        concurrency: { limit: 1 },
        dubbingConcurrency: { limit: 1 },
        musicConcurrency: { limit: 1 },
      },
      expiresAtUnix: 1,
    } as never;
    const wire = workspaceApiKeyResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceApiKeyResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit characterCount', () => {
    const value = {
      name: 'test-value',
      hint: 'test-value',
      keyId: 'test-value',
      serviceAccountUserId: 'test-value',
      createdAtUnix: 1,
      isDisabled: true,
      permissions: ['text_to_speech'],
      disableReason: 'trial_ended',
      characterLimit: 1,
      hashedXiApiKey: 'test-value',
      allowedIps: ['test-value'],
      thirdPartyDisableAllowed: true,
      platformLimits: {
        credits: { limit: 1, usage: 1 },
        pvc: { limit: 1 },
        concurrency: { limit: 1 },
        dubbingConcurrency: { limit: 1 },
        musicConcurrency: { limit: 1 },
      },
      expiresAtUnix: 1,
    } as never;
    const wire = workspaceApiKeyResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceApiKeyResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit allowedIps', () => {
    const value = {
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
      thirdPartyDisableAllowed: true,
      platformLimits: {
        credits: { limit: 1, usage: 1 },
        pvc: { limit: 1 },
        concurrency: { limit: 1 },
        dubbingConcurrency: { limit: 1 },
        musicConcurrency: { limit: 1 },
      },
      expiresAtUnix: 1,
    } as never;
    const wire = workspaceApiKeyResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceApiKeyResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit thirdPartyDisableAllowed', () => {
    const value = {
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
      platformLimits: {
        credits: { limit: 1, usage: 1 },
        pvc: { limit: 1 },
        concurrency: { limit: 1 },
        dubbingConcurrency: { limit: 1 },
        musicConcurrency: { limit: 1 },
      },
      expiresAtUnix: 1,
    } as never;
    const wire = workspaceApiKeyResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceApiKeyResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit platformLimits', () => {
    const value = {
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
      expiresAtUnix: 1,
    } as never;
    const wire = workspaceApiKeyResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceApiKeyResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit expiresAtUnix', () => {
    const value = {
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
      platformLimits: {
        credits: { limit: 1, usage: 1 },
        pvc: { limit: 1 },
        concurrency: { limit: 1 },
        dubbingConcurrency: { limit: 1 },
        musicConcurrency: { limit: 1 },
      },
    } as never;
    const wire = workspaceApiKeyResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceApiKeyResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      name: 42,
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
      platformLimits: {
        credits: { limit: 1, usage: 1 },
        pvc: { limit: 1 },
        concurrency: { limit: 1 },
        dubbingConcurrency: { limit: 1 },
        musicConcurrency: { limit: 1 },
      },
      expiresAtUnix: 1,
    } as unknown;
    expect(() => workspaceApiKeyResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
