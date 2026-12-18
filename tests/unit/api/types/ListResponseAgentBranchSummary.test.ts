import { describe, it, expect } from '@jest/globals';
import {
  listResponseAgentBranchSummary,
  listResponseAgentBranchSummaryRequest,
  listResponseAgentBranchSummaryResponse,
} from '../../../../src/api/types/ListResponseAgentBranchSummary';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ListResponseAgentBranchSummary', () => {
  it('round-trips fully populated', () => {
    const value = {
      meta: { total: 1, page: 1, pageSize: 1 },
      results: [
        {
          id: 'test-value',
          name: 'test-value',
          agentId: 'test-value',
          description: 'test-value',
          createdAt: 1,
          lastCommittedAt: 1,
          isArchived: true,
          protectionStatus: 'writer_perms_required',
          autoRebase: true,
          syncStatus: { branchId: 'test-value' },
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          currentLivePercentage: 1,
          parentBranchId: 'test-value',
          baseBranchId: 'test-value',
          draftExists: true,
          draftCreatedAt: 1,
          draftIsBehindTip: true,
          calls7D: 1,
          commitsAhead: 1,
          commitsBehind: 1,
          mergedIntoBranchId: 'test-value',
        },
      ],
    } as never;
    const wire = listResponseAgentBranchSummaryRequest.jsonOrThrow(value);
    const roundTripped = listResponseAgentBranchSummaryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit meta', () => {
    const value = {
      results: [
        {
          id: 'test-value',
          name: 'test-value',
          agentId: 'test-value',
          description: 'test-value',
          createdAt: 1,
          lastCommittedAt: 1,
          isArchived: true,
          protectionStatus: 'writer_perms_required',
          autoRebase: true,
          syncStatus: { branchId: 'test-value' },
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          currentLivePercentage: 1,
          parentBranchId: 'test-value',
          baseBranchId: 'test-value',
          draftExists: true,
          draftCreatedAt: 1,
          draftIsBehindTip: true,
          calls7D: 1,
          commitsAhead: 1,
          commitsBehind: 1,
          mergedIntoBranchId: 'test-value',
        },
      ],
    } as never;
    const wire = listResponseAgentBranchSummaryRequest.jsonOrThrow(value);
    const roundTripped = listResponseAgentBranchSummaryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
