import { describe, it, expect } from '@jest/globals';
import {
  createPrivateKeyJwtRequest,
  createPrivateKeyJwtRequestRequest,
  createPrivateKeyJwtRequestResponse,
} from '../../../../src/api/types/CreatePrivateKeyJwtRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreatePrivateKeyJwtRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      algorithm: 'HS256',
      keyId: 'test-value',
      issuer: 'test-value',
      audience: 'test-value',
      subject: 'test-value',
      expirationSeconds: 60,
      extraParams: { key: 'test-value' },
      extraHeaders: { key: 'test-value' },
      secretKey: 'test-value',
    } as never;
    const wire = createPrivateKeyJwtRequestRequest.jsonOrThrow(value);
    const roundTripped = createPrivateKeyJwtRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit algorithm', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      keyId: 'test-value',
      issuer: 'test-value',
      audience: 'test-value',
      subject: 'test-value',
      expirationSeconds: 60,
      extraParams: { key: 'test-value' },
      extraHeaders: { key: 'test-value' },
      secretKey: 'test-value',
    } as never;
    const wire = createPrivateKeyJwtRequestRequest.jsonOrThrow(value);
    const roundTripped = createPrivateKeyJwtRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit keyId', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      algorithm: 'HS256',
      issuer: 'test-value',
      audience: 'test-value',
      subject: 'test-value',
      expirationSeconds: 60,
      extraParams: { key: 'test-value' },
      extraHeaders: { key: 'test-value' },
      secretKey: 'test-value',
    } as never;
    const wire = createPrivateKeyJwtRequestRequest.jsonOrThrow(value);
    const roundTripped = createPrivateKeyJwtRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit expirationSeconds', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      algorithm: 'HS256',
      keyId: 'test-value',
      issuer: 'test-value',
      audience: 'test-value',
      subject: 'test-value',
      extraParams: { key: 'test-value' },
      extraHeaders: { key: 'test-value' },
      secretKey: 'test-value',
    } as never;
    const wire = createPrivateKeyJwtRequestRequest.jsonOrThrow(value);
    const roundTripped = createPrivateKeyJwtRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit extraParams', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      algorithm: 'HS256',
      keyId: 'test-value',
      issuer: 'test-value',
      audience: 'test-value',
      subject: 'test-value',
      expirationSeconds: 60,
      extraHeaders: { key: 'test-value' },
      secretKey: 'test-value',
    } as never;
    const wire = createPrivateKeyJwtRequestRequest.jsonOrThrow(value);
    const roundTripped = createPrivateKeyJwtRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit extraHeaders', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      algorithm: 'HS256',
      keyId: 'test-value',
      issuer: 'test-value',
      audience: 'test-value',
      subject: 'test-value',
      expirationSeconds: 60,
      extraParams: { key: 'test-value' },
      secretKey: 'test-value',
    } as never;
    const wire = createPrivateKeyJwtRequestRequest.jsonOrThrow(value);
    const roundTripped = createPrivateKeyJwtRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      name: 42,
      provider: 'test-value',
      algorithm: 'HS256',
      keyId: 'test-value',
      issuer: 'test-value',
      audience: 'test-value',
      subject: 'test-value',
      expirationSeconds: 60,
      extraParams: { key: 'test-value' },
      extraHeaders: { key: 'test-value' },
      secretKey: 'test-value',
    } as unknown;
    expect(() => createPrivateKeyJwtRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
