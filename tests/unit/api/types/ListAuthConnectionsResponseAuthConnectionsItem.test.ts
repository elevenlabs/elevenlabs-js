import { describe, it, expect } from '@jest/globals';
import {
  listAuthConnectionsResponseAuthConnectionsItem,
  listAuthConnectionsResponseAuthConnectionsItemRequest,
  listAuthConnectionsResponseAuthConnectionsItemResponse,
} from '../../../../src/api/types/ListAuthConnectionsResponseAuthConnectionsItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ListAuthConnectionsResponseAuthConnectionsItem', () => {
  it('accepts branch: OAuth2ClientCredsResponse', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      clientId: 'test-value',
      tokenUrl: 'test-value',
      scopes: ['test-value'],
      extraParams: { key: 'test-value' },
      basicAuthInHeader: true,
      id: 'test-value',
      usedBy: {},
      status: 'active',
      statusDetail: 'test-value',
      statusUpdatedAt: 'test-value',
      customHeaders: { key: 'test-value' },
      authType: 'oauth2_client_credentials',
    } as never;
    expect(() =>
      listAuthConnectionsResponseAuthConnectionsItemResponse.parseOrThrow(
        listAuthConnectionsResponseAuthConnectionsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: RefreshTokenAuthResponse', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      clientId: 'test-value',
      tokenUrl: 'test-value',
      scopes: ['test-value'],
      extraParams: { key: 'test-value' },
      id: 'test-value',
      usedBy: {},
      status: 'active',
      statusDetail: 'test-value',
      statusUpdatedAt: 'test-value',
      authType: 'refresh_token_auth',
    } as never;
    expect(() =>
      listAuthConnectionsResponseAuthConnectionsItemResponse.parseOrThrow(
        listAuthConnectionsResponseAuthConnectionsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: OAuth2PasswordGrantResponse', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      tokenUrl: 'test-value',
      username: 'test-value',
      credentialId: 'test-value',
      scopes: ['test-value'],
      id: 'test-value',
      usedBy: {},
      status: 'active',
      statusDetail: 'test-value',
      statusUpdatedAt: 'test-value',
      authType: 'oauth2_password_grant',
    } as never;
    expect(() =>
      listAuthConnectionsResponseAuthConnectionsItemResponse.parseOrThrow(
        listAuthConnectionsResponseAuthConnectionsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: BasicAuthResponse', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      username: 'test-value',
      id: 'test-value',
      usedBy: {},
      status: 'active',
      statusDetail: 'test-value',
      statusUpdatedAt: 'test-value',
      authType: 'basic_auth',
    } as never;
    expect(() =>
      listAuthConnectionsResponseAuthConnectionsItemResponse.parseOrThrow(
        listAuthConnectionsResponseAuthConnectionsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: BearerAuthResponse', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      id: 'test-value',
      usedBy: {},
      status: 'active',
      statusDetail: 'test-value',
      statusUpdatedAt: 'test-value',
      authType: 'bearer_auth',
    } as never;
    expect(() =>
      listAuthConnectionsResponseAuthConnectionsItemResponse.parseOrThrow(
        listAuthConnectionsResponseAuthConnectionsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: OAuth2JwtResponse', () => {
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
      id: 'test-value',
      usedBy: {},
      status: 'active',
      statusDetail: 'test-value',
      statusUpdatedAt: 'test-value',
      authType: 'oauth2_jwt',
    } as never;
    expect(() =>
      listAuthConnectionsResponseAuthConnectionsItemResponse.parseOrThrow(
        listAuthConnectionsResponseAuthConnectionsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: PrivateKeyJwtResponse', () => {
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
      id: 'test-value',
      usedBy: {},
      status: 'active',
      statusDetail: 'test-value',
      statusUpdatedAt: 'test-value',
      authType: 'private_key_jwt',
    } as never;
    expect(() =>
      listAuthConnectionsResponseAuthConnectionsItemResponse.parseOrThrow(
        listAuthConnectionsResponseAuthConnectionsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: MtlsAuthResponse', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      id: 'test-value',
      usedBy: {},
      status: 'active',
      statusDetail: 'test-value',
      statusUpdatedAt: 'test-value',
      authType: 'mtls',
    } as never;
    expect(() =>
      listAuthConnectionsResponseAuthConnectionsItemResponse.parseOrThrow(
        listAuthConnectionsResponseAuthConnectionsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: CustomHeaderAuthResponse', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      headerName: 'test-value',
      id: 'test-value',
      usedBy: {},
      status: 'active',
      statusDetail: 'test-value',
      statusUpdatedAt: 'test-value',
      authType: 'custom_header_auth',
    } as never;
    expect(() =>
      listAuthConnectionsResponseAuthConnectionsItemResponse.parseOrThrow(
        listAuthConnectionsResponseAuthConnectionsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ApiIntegrationOAuth2AuthCodeResponse', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      tokenUrl: 'test-value',
      scopes: ['test-value'],
      scopeSeparator: ' ',
      expiresAt: 'test-value',
      integrationId: 'test-value',
      credentialId: 'test-value',
      id: 'test-value',
      usedBy: {},
      status: 'active',
      statusDetail: 'test-value',
      statusUpdatedAt: 'test-value',
      authType: 'api_integration_oauth2_auth_code',
    } as never;
    expect(() =>
      listAuthConnectionsResponseAuthConnectionsItemResponse.parseOrThrow(
        listAuthConnectionsResponseAuthConnectionsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ApiIntegrationOAuth2CustomAppResponse', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      tokenUrl: 'test-value',
      scopes: ['test-value'],
      scopeSeparator: ' ',
      expiresAt: 'test-value',
      integrationId: 'test-value',
      credentialId: 'test-value',
      clientId: 'test-value',
      id: 'test-value',
      usedBy: {},
      status: 'active',
      statusDetail: 'test-value',
      statusUpdatedAt: 'test-value',
      authType: 'api_integration_oauth2_custom_app',
    } as never;
    expect(() =>
      listAuthConnectionsResponseAuthConnectionsItemResponse.parseOrThrow(
        listAuthConnectionsResponseAuthConnectionsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WhatsAppAuthResponse', () => {
    const value = {
      name: 'test-value',
      provider: 'whatsapp',
      phoneNumberId: 'test-value',
      id: 'test-value',
      usedBy: {},
      status: 'active',
      statusDetail: 'test-value',
      statusUpdatedAt: 'test-value',
      authType: 'whatsapp_auth',
    } as never;
    expect(() =>
      listAuthConnectionsResponseAuthConnectionsItemResponse.parseOrThrow(
        listAuthConnectionsResponseAuthConnectionsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: SlackBotAuthResponse', () => {
    const value = {
      name: 'test-value',
      provider: 'Slack',
      id: 'test-value',
      usedBy: {},
      status: 'active',
      statusDetail: 'test-value',
      statusUpdatedAt: 'test-value',
      authType: 'slack_bot_auth',
    } as never;
    expect(() =>
      listAuthConnectionsResponseAuthConnectionsItemResponse.parseOrThrow(
        listAuthConnectionsResponseAuthConnectionsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: UrlSecretAuthResponse', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      id: 'test-value',
      usedBy: {},
      status: 'active',
      statusDetail: 'test-value',
      statusUpdatedAt: 'test-value',
      authType: 'url_secret',
    } as never;
    expect(() =>
      listAuthConnectionsResponseAuthConnectionsItemResponse.parseOrThrow(
        listAuthConnectionsResponseAuthConnectionsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
