import { describe, it, expect } from '@jest/globals';
import {
  convAiWorkspaceStoredSecretConfig,
  convAiWorkspaceStoredSecretConfigRequest,
  convAiWorkspaceStoredSecretConfigResponse,
} from '../../../../src/api/types/ConvAiWorkspaceStoredSecretConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConvAiWorkspaceStoredSecretConfig', () => {
  it('round-trips fully populated', () => {
    const value = {
      type: 'stored',
      secretId: 'test-value',
      name: 'test-value',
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
        toolsHasMore: true,
        agents: [
          {
            referencedResourceIds: ['test-value'],
            id: 'test-value',
            name: 'test-value',
            createdAtUnixSecs: 1,
            accessLevel: 'admin',
            type: 'available',
          },
        ],
        agentsHasMore: true,
        phoneNumbers: [
          {
            phoneNumberId: 'test-value',
            phoneNumber: 'test-value',
            label: 'test-value',
            provider: 'twilio',
          },
        ],
        phoneNumbersHasMore: true,
        mcpServers: [
          {
            id: 'test-value',
            name: 'test-value',
            createdAtUnixSecs: 1,
            accessLevel: 'admin',
            type: 'available',
          },
        ],
        others: ['conversation_initiation_webhook'],
      },
    } as never;
    const wire = convAiWorkspaceStoredSecretConfigRequest.jsonOrThrow(value);
    const roundTripped = convAiWorkspaceStoredSecretConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string secretId', () => {
    const value = {
      type: 'stored',
      secretId: 42,
      name: 'test-value',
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
        toolsHasMore: true,
        agents: [
          {
            referencedResourceIds: ['test-value'],
            id: 'test-value',
            name: 'test-value',
            createdAtUnixSecs: 1,
            accessLevel: 'admin',
            type: 'available',
          },
        ],
        agentsHasMore: true,
        phoneNumbers: [
          {
            phoneNumberId: 'test-value',
            phoneNumber: 'test-value',
            label: 'test-value',
            provider: 'twilio',
          },
        ],
        phoneNumbersHasMore: true,
        mcpServers: [
          {
            id: 'test-value',
            name: 'test-value',
            createdAtUnixSecs: 1,
            accessLevel: 'admin',
            type: 'available',
          },
        ],
        others: ['conversation_initiation_webhook'],
      },
    } as unknown;
    expect(() => convAiWorkspaceStoredSecretConfigRequest.jsonOrThrow(value)).toThrow();
  });
});
