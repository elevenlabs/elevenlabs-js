import { describe, it, expect } from '@jest/globals';
import {
  agentDeploymentHistoryItem,
  agentDeploymentHistoryItemRequest,
  agentDeploymentHistoryItemResponse,
} from '../../../../src/api/types/AgentDeploymentHistoryItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentDeploymentHistoryItem', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      trafficPercentageBranchIdMap: { key: 1 },
      deployedAtUnixSecs: 1,
      isActive: true,
      source: 'manual',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
    } as never;
    const wire = agentDeploymentHistoryItemRequest.jsonOrThrow(value);
    const roundTripped = agentDeploymentHistoryItemResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit trafficPercentageBranchIdMap', () => {
    const value = {
      id: 'test-value',
      deployedAtUnixSecs: 1,
      isActive: true,
      source: 'manual',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
    } as never;
    const wire = agentDeploymentHistoryItemRequest.jsonOrThrow(value);
    const roundTripped = agentDeploymentHistoryItemResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit source', () => {
    const value = {
      id: 'test-value',
      trafficPercentageBranchIdMap: { key: 1 },
      deployedAtUnixSecs: 1,
      isActive: true,
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
    } as never;
    const wire = agentDeploymentHistoryItemRequest.jsonOrThrow(value);
    const roundTripped = agentDeploymentHistoryItemResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit accessInfo', () => {
    const value = {
      id: 'test-value',
      trafficPercentageBranchIdMap: { key: 1 },
      deployedAtUnixSecs: 1,
      isActive: true,
      source: 'manual',
    } as never;
    const wire = agentDeploymentHistoryItemRequest.jsonOrThrow(value);
    const roundTripped = agentDeploymentHistoryItemResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
      trafficPercentageBranchIdMap: { key: 1 },
      deployedAtUnixSecs: 1,
      isActive: true,
      source: 'manual',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
    } as unknown;
    expect(() => agentDeploymentHistoryItemRequest.jsonOrThrow(value)).toThrow();
  });
});
