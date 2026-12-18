import { describe, it, expect } from '@jest/globals';
import {
  listResponseAgentDeploymentHistoryItem,
  listResponseAgentDeploymentHistoryItemRequest,
  listResponseAgentDeploymentHistoryItemResponse,
} from '../../../../src/api/types/ListResponseAgentDeploymentHistoryItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ListResponseAgentDeploymentHistoryItem', () => {
  it('round-trips fully populated', () => {
    const value = {
      meta: { total: 1, page: 1, pageSize: 1 },
      results: [
        {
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
          },
        },
      ],
    } as never;
    const wire = listResponseAgentDeploymentHistoryItemRequest.jsonOrThrow(value);
    const roundTripped = listResponseAgentDeploymentHistoryItemResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit meta', () => {
    const value = {
      results: [
        {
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
          },
        },
      ],
    } as never;
    const wire = listResponseAgentDeploymentHistoryItemRequest.jsonOrThrow(value);
    const roundTripped = listResponseAgentDeploymentHistoryItemResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
