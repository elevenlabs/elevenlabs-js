import { describe, it, expect } from '@jest/globals';
import {
  convAiStoredSecretDependencies,
  convAiStoredSecretDependenciesRequest,
  convAiStoredSecretDependenciesResponse,
} from '../../../../src/api/types/ConvAiStoredSecretDependencies';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConvAiStoredSecretDependencies', () => {
  it('round-trips fully populated', () => {
    const value = {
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
    } as never;
    const wire = convAiStoredSecretDependenciesRequest.jsonOrThrow(value);
    const roundTripped = convAiStoredSecretDependenciesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolsHasMore', () => {
    const value = {
      tools: [
        {
          id: 'test-value',
          name: 'test-value',
          createdAtUnixSecs: 1,
          accessLevel: 'admin',
          type: 'available',
        },
      ],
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
    } as never;
    const wire = convAiStoredSecretDependenciesRequest.jsonOrThrow(value);
    const roundTripped = convAiStoredSecretDependenciesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit agentsHasMore', () => {
    const value = {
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
    } as never;
    const wire = convAiStoredSecretDependenciesRequest.jsonOrThrow(value);
    const roundTripped = convAiStoredSecretDependenciesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit phoneNumbers', () => {
    const value = {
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
    } as never;
    const wire = convAiStoredSecretDependenciesRequest.jsonOrThrow(value);
    const roundTripped = convAiStoredSecretDependenciesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit phoneNumbersHasMore', () => {
    const value = {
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
    } as never;
    const wire = convAiStoredSecretDependenciesRequest.jsonOrThrow(value);
    const roundTripped = convAiStoredSecretDependenciesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mcpServers', () => {
    const value = {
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
      others: ['conversation_initiation_webhook'],
    } as never;
    const wire = convAiStoredSecretDependenciesRequest.jsonOrThrow(value);
    const roundTripped = convAiStoredSecretDependenciesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
