import { describe, it, expect } from '@jest/globals';
import {
  updateOAuth2JwtRequest,
  updateOAuth2JwtRequestRequest,
  updateOAuth2JwtRequestResponse,
} from '../../../../src/api/types/UpdateOAuth2JwtRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UpdateOAuth2JwtRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      provider: 'test-value',
      algorithm: 'HS256',
      keyId: 'test-value',
      issuer: 'test-value',
      audience: 'test-value',
      subject: 'test-value',
      expirationSeconds: 60,
      extraParams: { key: 'test-value' },
      scopes: ['test-value'],
      tokenResponseField: 'access_token',
      jwtUsage: 'authorization_grant',
      extraHeaders: { key: 'test-value' },
      secretKey: 'test-value',
    } as never;
    const wire = updateOAuth2JwtRequestRequest.jsonOrThrow(value);
    const roundTripped = updateOAuth2JwtRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit provider', () => {
    const value = {
      algorithm: 'HS256',
      keyId: 'test-value',
      issuer: 'test-value',
      audience: 'test-value',
      subject: 'test-value',
      expirationSeconds: 60,
      extraParams: { key: 'test-value' },
      scopes: ['test-value'],
      tokenResponseField: 'access_token',
      jwtUsage: 'authorization_grant',
      extraHeaders: { key: 'test-value' },
      secretKey: 'test-value',
    } as never;
    const wire = updateOAuth2JwtRequestRequest.jsonOrThrow(value);
    const roundTripped = updateOAuth2JwtRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit algorithm', () => {
    const value = {
      provider: 'test-value',
      keyId: 'test-value',
      issuer: 'test-value',
      audience: 'test-value',
      subject: 'test-value',
      expirationSeconds: 60,
      extraParams: { key: 'test-value' },
      scopes: ['test-value'],
      tokenResponseField: 'access_token',
      jwtUsage: 'authorization_grant',
      extraHeaders: { key: 'test-value' },
      secretKey: 'test-value',
    } as never;
    const wire = updateOAuth2JwtRequestRequest.jsonOrThrow(value);
    const roundTripped = updateOAuth2JwtRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit keyId', () => {
    const value = {
      provider: 'test-value',
      algorithm: 'HS256',
      issuer: 'test-value',
      audience: 'test-value',
      subject: 'test-value',
      expirationSeconds: 60,
      extraParams: { key: 'test-value' },
      scopes: ['test-value'],
      tokenResponseField: 'access_token',
      jwtUsage: 'authorization_grant',
      extraHeaders: { key: 'test-value' },
      secretKey: 'test-value',
    } as never;
    const wire = updateOAuth2JwtRequestRequest.jsonOrThrow(value);
    const roundTripped = updateOAuth2JwtRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit issuer', () => {
    const value = {
      provider: 'test-value',
      algorithm: 'HS256',
      keyId: 'test-value',
      audience: 'test-value',
      subject: 'test-value',
      expirationSeconds: 60,
      extraParams: { key: 'test-value' },
      scopes: ['test-value'],
      tokenResponseField: 'access_token',
      jwtUsage: 'authorization_grant',
      extraHeaders: { key: 'test-value' },
      secretKey: 'test-value',
    } as never;
    const wire = updateOAuth2JwtRequestRequest.jsonOrThrow(value);
    const roundTripped = updateOAuth2JwtRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit audience', () => {
    const value = {
      provider: 'test-value',
      algorithm: 'HS256',
      keyId: 'test-value',
      issuer: 'test-value',
      subject: 'test-value',
      expirationSeconds: 60,
      extraParams: { key: 'test-value' },
      scopes: ['test-value'],
      tokenResponseField: 'access_token',
      jwtUsage: 'authorization_grant',
      extraHeaders: { key: 'test-value' },
      secretKey: 'test-value',
    } as never;
    const wire = updateOAuth2JwtRequestRequest.jsonOrThrow(value);
    const roundTripped = updateOAuth2JwtRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit subject', () => {
    const value = {
      provider: 'test-value',
      algorithm: 'HS256',
      keyId: 'test-value',
      issuer: 'test-value',
      audience: 'test-value',
      expirationSeconds: 60,
      extraParams: { key: 'test-value' },
      scopes: ['test-value'],
      tokenResponseField: 'access_token',
      jwtUsage: 'authorization_grant',
      extraHeaders: { key: 'test-value' },
      secretKey: 'test-value',
    } as never;
    const wire = updateOAuth2JwtRequestRequest.jsonOrThrow(value);
    const roundTripped = updateOAuth2JwtRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit expirationSeconds', () => {
    const value = {
      provider: 'test-value',
      algorithm: 'HS256',
      keyId: 'test-value',
      issuer: 'test-value',
      audience: 'test-value',
      subject: 'test-value',
      extraParams: { key: 'test-value' },
      scopes: ['test-value'],
      tokenResponseField: 'access_token',
      jwtUsage: 'authorization_grant',
      extraHeaders: { key: 'test-value' },
      secretKey: 'test-value',
    } as never;
    const wire = updateOAuth2JwtRequestRequest.jsonOrThrow(value);
    const roundTripped = updateOAuth2JwtRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit extraParams', () => {
    const value = {
      provider: 'test-value',
      algorithm: 'HS256',
      keyId: 'test-value',
      issuer: 'test-value',
      audience: 'test-value',
      subject: 'test-value',
      expirationSeconds: 60,
      scopes: ['test-value'],
      tokenResponseField: 'access_token',
      jwtUsage: 'authorization_grant',
      extraHeaders: { key: 'test-value' },
      secretKey: 'test-value',
    } as never;
    const wire = updateOAuth2JwtRequestRequest.jsonOrThrow(value);
    const roundTripped = updateOAuth2JwtRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit scopes', () => {
    const value = {
      provider: 'test-value',
      algorithm: 'HS256',
      keyId: 'test-value',
      issuer: 'test-value',
      audience: 'test-value',
      subject: 'test-value',
      expirationSeconds: 60,
      extraParams: { key: 'test-value' },
      tokenResponseField: 'access_token',
      jwtUsage: 'authorization_grant',
      extraHeaders: { key: 'test-value' },
      secretKey: 'test-value',
    } as never;
    const wire = updateOAuth2JwtRequestRequest.jsonOrThrow(value);
    const roundTripped = updateOAuth2JwtRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit tokenResponseField', () => {
    const value = {
      provider: 'test-value',
      algorithm: 'HS256',
      keyId: 'test-value',
      issuer: 'test-value',
      audience: 'test-value',
      subject: 'test-value',
      expirationSeconds: 60,
      extraParams: { key: 'test-value' },
      scopes: ['test-value'],
      jwtUsage: 'authorization_grant',
      extraHeaders: { key: 'test-value' },
      secretKey: 'test-value',
    } as never;
    const wire = updateOAuth2JwtRequestRequest.jsonOrThrow(value);
    const roundTripped = updateOAuth2JwtRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit jwtUsage', () => {
    const value = {
      provider: 'test-value',
      algorithm: 'HS256',
      keyId: 'test-value',
      issuer: 'test-value',
      audience: 'test-value',
      subject: 'test-value',
      expirationSeconds: 60,
      extraParams: { key: 'test-value' },
      scopes: ['test-value'],
      tokenResponseField: 'access_token',
      extraHeaders: { key: 'test-value' },
      secretKey: 'test-value',
    } as never;
    const wire = updateOAuth2JwtRequestRequest.jsonOrThrow(value);
    const roundTripped = updateOAuth2JwtRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit extraHeaders', () => {
    const value = {
      provider: 'test-value',
      algorithm: 'HS256',
      keyId: 'test-value',
      issuer: 'test-value',
      audience: 'test-value',
      subject: 'test-value',
      expirationSeconds: 60,
      extraParams: { key: 'test-value' },
      scopes: ['test-value'],
      tokenResponseField: 'access_token',
      jwtUsage: 'authorization_grant',
      secretKey: 'test-value',
    } as never;
    const wire = updateOAuth2JwtRequestRequest.jsonOrThrow(value);
    const roundTripped = updateOAuth2JwtRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit secretKey', () => {
    const value = {
      provider: 'test-value',
      algorithm: 'HS256',
      keyId: 'test-value',
      issuer: 'test-value',
      audience: 'test-value',
      subject: 'test-value',
      expirationSeconds: 60,
      extraParams: { key: 'test-value' },
      scopes: ['test-value'],
      tokenResponseField: 'access_token',
      jwtUsage: 'authorization_grant',
      extraHeaders: { key: 'test-value' },
    } as never;
    const wire = updateOAuth2JwtRequestRequest.jsonOrThrow(value);
    const roundTripped = updateOAuth2JwtRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
