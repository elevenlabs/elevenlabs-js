import { describe, it, expect } from '@jest/globals';
import {
  authConnectionDependencies,
  authConnectionDependenciesRequest,
  authConnectionDependenciesResponse,
} from '../../../../src/api/types/AuthConnectionDependencies';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AuthConnectionDependencies', () => {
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
    } as never;
    const wire = authConnectionDependenciesRequest.jsonOrThrow(value);
    const roundTripped = authConnectionDependenciesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit tools', () => {
    const value = {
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
    } as never;
    const wire = authConnectionDependenciesRequest.jsonOrThrow(value);
    const roundTripped = authConnectionDependenciesResponse.parseOrThrow(wire);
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
      integrationConnections: [{ id: 'test-value', name: 'test-value' }],
      environmentVariables: [{ id: 'test-value', label: 'test-value' }],
    } as never;
    const wire = authConnectionDependenciesRequest.jsonOrThrow(value);
    const roundTripped = authConnectionDependenciesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit integrationConnections', () => {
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
      mcpServers: [
        {
          id: 'test-value',
          name: 'test-value',
          createdAtUnixSecs: 1,
          accessLevel: 'admin',
          type: 'available',
        },
      ],
      environmentVariables: [{ id: 'test-value', label: 'test-value' }],
    } as never;
    const wire = authConnectionDependenciesRequest.jsonOrThrow(value);
    const roundTripped = authConnectionDependenciesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit environmentVariables', () => {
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
    } as never;
    const wire = authConnectionDependenciesRequest.jsonOrThrow(value);
    const roundTripped = authConnectionDependenciesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
