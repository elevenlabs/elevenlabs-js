import { describe, it, expect } from '@jest/globals';
import {
  createAuthConnectionsRequestBody,
  createAuthConnectionsRequestBodyRequest,
  createAuthConnectionsRequestBodyResponse,
} from '../../../../../../../../src/api/resources/workspace/resources/authConnections/types/CreateAuthConnectionsRequestBody';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateAuthConnectionsRequestBody', () => {
  it('accepts branch: CreateOAuth2ClientCredsRequest', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      clientId: 'test-value',
      tokenUrl: 'test-value',
      scopes: ['test-value'],
      extraParams: { key: 'test-value' },
      basicAuthInHeader: true,
      clientSecret: 'test-value',
      customHeaders: { key: 'test-value' },
      authType: 'oauth2_client_credentials',
    } as never;
    expect(() =>
      createAuthConnectionsRequestBodyResponse.parseOrThrow(
        createAuthConnectionsRequestBodyRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: CreateCustomHeaderAuthRequest', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      headerName: 'test-value',
      token: 'test-value',
      authType: 'custom_header_auth',
    } as never;
    expect(() =>
      createAuthConnectionsRequestBodyResponse.parseOrThrow(
        createAuthConnectionsRequestBodyRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: CreateBasicAuthRequest', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      username: 'test-value',
      password: 'test-value',
      authType: 'basic_auth',
    } as never;
    expect(() =>
      createAuthConnectionsRequestBodyResponse.parseOrThrow(
        createAuthConnectionsRequestBodyRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: CreateBearerAuthRequest', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      token: 'test-value',
      authType: 'bearer_auth',
    } as never;
    expect(() =>
      createAuthConnectionsRequestBodyResponse.parseOrThrow(
        createAuthConnectionsRequestBodyRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: CreateOAuth2JwtRequest', () => {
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
      tokenUrl: 'test-value',
      scopes: ['test-value'],
      tokenResponseField: 'access_token',
      jwtUsage: 'authorization_grant',
      secretKey: 'test-value',
      authType: 'oauth2_jwt',
    } as never;
    expect(() =>
      createAuthConnectionsRequestBodyResponse.parseOrThrow(
        createAuthConnectionsRequestBodyRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: CreatePrivateKeyJwtRequest', () => {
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
      authType: 'private_key_jwt',
    } as never;
    expect(() =>
      createAuthConnectionsRequestBodyResponse.parseOrThrow(
        createAuthConnectionsRequestBodyRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: CreateMtlsAuthRequest', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      clientCertificate: 'test-value',
      clientKey: 'test-value',
      caCertificate: 'test-value',
      keyPassphrase: 'test-value',
      authType: 'mtls',
    } as never;
    expect(() =>
      createAuthConnectionsRequestBodyResponse.parseOrThrow(
        createAuthConnectionsRequestBodyRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
