import { describe, it, expect } from '@jest/globals';
import {
  apiIntegrationOAuth2CustomAppResponse,
  apiIntegrationOAuth2CustomAppResponseRequest,
  apiIntegrationOAuth2CustomAppResponseResponse,
} from '../../../../src/api/types/ApiIntegrationOAuth2CustomAppResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ApiIntegrationOAuth2CustomAppResponse', () => {
  it('round-trips fully populated', () => {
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
      usedBy: {
        tools: [
          {
            id: 'test-value',
            name: 'test-value',
            createdAtUnixSecs: 1,
            accessLevel: 'admin',
            type: 'available',
          },
        ],
        mcpServers: [
          {
            id: 'test-value',
            name: 'test-value',
            createdAtUnixSecs: 1,
            accessLevel: 'admin',
            type: 'available',
          },
        ],
        integrationConnections: [{ id: 'test-value', name: 'test-value' }],
        environmentVariables: [{ id: 'test-value', label: 'test-value' }],
      },
      status: 'active',
      statusDetail: 'test-value',
      statusUpdatedAt: 'test-value',
    } as never;
    const wire = apiIntegrationOAuth2CustomAppResponseRequest.jsonOrThrow(value);
    const roundTripped = apiIntegrationOAuth2CustomAppResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit scopes', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      tokenUrl: 'test-value',
      scopeSeparator: ' ',
      expiresAt: 'test-value',
      integrationId: 'test-value',
      credentialId: 'test-value',
      clientId: 'test-value',
      id: 'test-value',
      usedBy: {
        tools: [
          {
            id: 'test-value',
            name: 'test-value',
            createdAtUnixSecs: 1,
            accessLevel: 'admin',
            type: 'available',
          },
        ],
        mcpServers: [
          {
            id: 'test-value',
            name: 'test-value',
            createdAtUnixSecs: 1,
            accessLevel: 'admin',
            type: 'available',
          },
        ],
        integrationConnections: [{ id: 'test-value', name: 'test-value' }],
        environmentVariables: [{ id: 'test-value', label: 'test-value' }],
      },
      status: 'active',
      statusDetail: 'test-value',
      statusUpdatedAt: 'test-value',
    } as never;
    const wire = apiIntegrationOAuth2CustomAppResponseRequest.jsonOrThrow(value);
    const roundTripped = apiIntegrationOAuth2CustomAppResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit scopeSeparator', () => {
    const value = {
      name: 'test-value',
      provider: 'test-value',
      tokenUrl: 'test-value',
      scopes: ['test-value'],
      expiresAt: 'test-value',
      integrationId: 'test-value',
      credentialId: 'test-value',
      clientId: 'test-value',
      id: 'test-value',
      usedBy: {
        tools: [
          {
            id: 'test-value',
            name: 'test-value',
            createdAtUnixSecs: 1,
            accessLevel: 'admin',
            type: 'available',
          },
        ],
        mcpServers: [
          {
            id: 'test-value',
            name: 'test-value',
            createdAtUnixSecs: 1,
            accessLevel: 'admin',
            type: 'available',
          },
        ],
        integrationConnections: [{ id: 'test-value', name: 'test-value' }],
        environmentVariables: [{ id: 'test-value', label: 'test-value' }],
      },
      status: 'active',
      statusDetail: 'test-value',
      statusUpdatedAt: 'test-value',
    } as never;
    const wire = apiIntegrationOAuth2CustomAppResponseRequest.jsonOrThrow(value);
    const roundTripped = apiIntegrationOAuth2CustomAppResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit usedBy', () => {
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
      status: 'active',
      statusDetail: 'test-value',
      statusUpdatedAt: 'test-value',
    } as never;
    const wire = apiIntegrationOAuth2CustomAppResponseRequest.jsonOrThrow(value);
    const roundTripped = apiIntegrationOAuth2CustomAppResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit status', () => {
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
      usedBy: {
        tools: [
          {
            id: 'test-value',
            name: 'test-value',
            createdAtUnixSecs: 1,
            accessLevel: 'admin',
            type: 'available',
          },
        ],
        mcpServers: [
          {
            id: 'test-value',
            name: 'test-value',
            createdAtUnixSecs: 1,
            accessLevel: 'admin',
            type: 'available',
          },
        ],
        integrationConnections: [{ id: 'test-value', name: 'test-value' }],
        environmentVariables: [{ id: 'test-value', label: 'test-value' }],
      },
      statusDetail: 'test-value',
      statusUpdatedAt: 'test-value',
    } as never;
    const wire = apiIntegrationOAuth2CustomAppResponseRequest.jsonOrThrow(value);
    const roundTripped = apiIntegrationOAuth2CustomAppResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit statusDetail', () => {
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
      usedBy: {
        tools: [
          {
            id: 'test-value',
            name: 'test-value',
            createdAtUnixSecs: 1,
            accessLevel: 'admin',
            type: 'available',
          },
        ],
        mcpServers: [
          {
            id: 'test-value',
            name: 'test-value',
            createdAtUnixSecs: 1,
            accessLevel: 'admin',
            type: 'available',
          },
        ],
        integrationConnections: [{ id: 'test-value', name: 'test-value' }],
        environmentVariables: [{ id: 'test-value', label: 'test-value' }],
      },
      status: 'active',
      statusUpdatedAt: 'test-value',
    } as never;
    const wire = apiIntegrationOAuth2CustomAppResponseRequest.jsonOrThrow(value);
    const roundTripped = apiIntegrationOAuth2CustomAppResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit statusUpdatedAt', () => {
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
      usedBy: {
        tools: [
          {
            id: 'test-value',
            name: 'test-value',
            createdAtUnixSecs: 1,
            accessLevel: 'admin',
            type: 'available',
          },
        ],
        mcpServers: [
          {
            id: 'test-value',
            name: 'test-value',
            createdAtUnixSecs: 1,
            accessLevel: 'admin',
            type: 'available',
          },
        ],
        integrationConnections: [{ id: 'test-value', name: 'test-value' }],
        environmentVariables: [{ id: 'test-value', label: 'test-value' }],
      },
      status: 'active',
      statusDetail: 'test-value',
    } as never;
    const wire = apiIntegrationOAuth2CustomAppResponseRequest.jsonOrThrow(value);
    const roundTripped = apiIntegrationOAuth2CustomAppResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      name: 42,
      provider: 'test-value',
      tokenUrl: 'test-value',
      scopes: ['test-value'],
      scopeSeparator: ' ',
      expiresAt: 'test-value',
      integrationId: 'test-value',
      credentialId: 'test-value',
      clientId: 'test-value',
      id: 'test-value',
      usedBy: {
        tools: [
          {
            id: 'test-value',
            name: 'test-value',
            createdAtUnixSecs: 1,
            accessLevel: 'admin',
            type: 'available',
          },
        ],
        mcpServers: [
          {
            id: 'test-value',
            name: 'test-value',
            createdAtUnixSecs: 1,
            accessLevel: 'admin',
            type: 'available',
          },
        ],
        integrationConnections: [{ id: 'test-value', name: 'test-value' }],
        environmentVariables: [{ id: 'test-value', label: 'test-value' }],
      },
      status: 'active',
      statusDetail: 'test-value',
      statusUpdatedAt: 'test-value',
    } as unknown;
    expect(() => apiIntegrationOAuth2CustomAppResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
