import { describe, it, expect } from '@jest/globals';
import {
  bodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPost,
  createServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostRequest,
  createServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostResponse,
} from '../../../../../../../../src/api/resources/serviceAccounts/resources/apiKeys/types/BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      permissions: ['text_to_speech'],
      characterLimit: 1,
      allowedIps: ['test-value'],
      thirdPartyDisableAllowed: true,
      ttsConcurrencyLimit: 1,
      dubbingConcurrencyLimit: 1,
      musicConcurrencyLimit: 1,
      expiresAtUnix: 1,
    } as never;
    const wire =
      createServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      createServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit characterLimit', () => {
    const value = {
      name: 'test-value',
      permissions: ['text_to_speech'],
      allowedIps: ['test-value'],
      thirdPartyDisableAllowed: true,
      ttsConcurrencyLimit: 1,
      dubbingConcurrencyLimit: 1,
      musicConcurrencyLimit: 1,
      expiresAtUnix: 1,
    } as never;
    const wire =
      createServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      createServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit allowedIps', () => {
    const value = {
      name: 'test-value',
      permissions: ['text_to_speech'],
      characterLimit: 1,
      thirdPartyDisableAllowed: true,
      ttsConcurrencyLimit: 1,
      dubbingConcurrencyLimit: 1,
      musicConcurrencyLimit: 1,
      expiresAtUnix: 1,
    } as never;
    const wire =
      createServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      createServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit thirdPartyDisableAllowed', () => {
    const value = {
      name: 'test-value',
      permissions: ['text_to_speech'],
      characterLimit: 1,
      allowedIps: ['test-value'],
      ttsConcurrencyLimit: 1,
      dubbingConcurrencyLimit: 1,
      musicConcurrencyLimit: 1,
      expiresAtUnix: 1,
    } as never;
    const wire =
      createServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      createServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit ttsConcurrencyLimit', () => {
    const value = {
      name: 'test-value',
      permissions: ['text_to_speech'],
      characterLimit: 1,
      allowedIps: ['test-value'],
      thirdPartyDisableAllowed: true,
      dubbingConcurrencyLimit: 1,
      musicConcurrencyLimit: 1,
      expiresAtUnix: 1,
    } as never;
    const wire =
      createServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      createServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit dubbingConcurrencyLimit', () => {
    const value = {
      name: 'test-value',
      permissions: ['text_to_speech'],
      characterLimit: 1,
      allowedIps: ['test-value'],
      thirdPartyDisableAllowed: true,
      ttsConcurrencyLimit: 1,
      musicConcurrencyLimit: 1,
      expiresAtUnix: 1,
    } as never;
    const wire =
      createServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      createServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit musicConcurrencyLimit', () => {
    const value = {
      name: 'test-value',
      permissions: ['text_to_speech'],
      characterLimit: 1,
      allowedIps: ['test-value'],
      thirdPartyDisableAllowed: true,
      ttsConcurrencyLimit: 1,
      dubbingConcurrencyLimit: 1,
      expiresAtUnix: 1,
    } as never;
    const wire =
      createServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      createServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit expiresAtUnix', () => {
    const value = {
      name: 'test-value',
      permissions: ['text_to_speech'],
      characterLimit: 1,
      allowedIps: ['test-value'],
      thirdPartyDisableAllowed: true,
      ttsConcurrencyLimit: 1,
      dubbingConcurrencyLimit: 1,
      musicConcurrencyLimit: 1,
    } as never;
    const wire =
      createServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      createServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      name: 42,
      permissions: ['text_to_speech'],
      characterLimit: 1,
      allowedIps: ['test-value'],
      thirdPartyDisableAllowed: true,
      ttsConcurrencyLimit: 1,
      dubbingConcurrencyLimit: 1,
      musicConcurrencyLimit: 1,
      expiresAtUnix: 1,
    } as unknown;
    expect(() =>
      createServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostRequest.jsonOrThrow(
        value,
      ),
    ).toThrow();
  });
});
