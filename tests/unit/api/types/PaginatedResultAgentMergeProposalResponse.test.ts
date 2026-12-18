import { describe, it, expect } from '@jest/globals';
import {
  paginatedResultAgentMergeProposalResponse,
  paginatedResultAgentMergeProposalResponseRequest,
  paginatedResultAgentMergeProposalResponseResponse,
} from '../../../../src/api/types/PaginatedResultAgentMergeProposalResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PaginatedResultAgentMergeProposalResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      results: [
        {
          id: 'test-value',
          agentId: 'test-value',
          sourceBranchId: 'test-value',
          targetBranchId: 'test-value',
          sourceTipVersionIdAtCreation: 'test-value',
          title: 'test-value',
          description: 'test-value',
          requestedReviewerUserIds: ['test-value'],
          reviews: [
            { userId: 'test-value', state: 'approved', submittedAt: 1, comment: 'test-value' },
          ],
          comments: [{ id: 'test-value', userId: 'test-value', body: 'test-value', createdAt: 1 }],
          outcome: { status: 'open' },
          createdAt: 1,
          updatedAt: 1,
          authorUserId: 'test-value',
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = paginatedResultAgentMergeProposalResponseRequest.jsonOrThrow(value);
    const roundTripped = paginatedResultAgentMergeProposalResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hasMore', () => {
    const value = {
      results: [
        {
          id: 'test-value',
          agentId: 'test-value',
          sourceBranchId: 'test-value',
          targetBranchId: 'test-value',
          sourceTipVersionIdAtCreation: 'test-value',
          title: 'test-value',
          description: 'test-value',
          requestedReviewerUserIds: ['test-value'],
          reviews: [
            { userId: 'test-value', state: 'approved', submittedAt: 1, comment: 'test-value' },
          ],
          comments: [{ id: 'test-value', userId: 'test-value', body: 'test-value', createdAt: 1 }],
          outcome: { status: 'open' },
          createdAt: 1,
          updatedAt: 1,
          authorUserId: 'test-value',
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
        },
      ],
      nextCursor: 'test-value',
    } as never;
    const wire = paginatedResultAgentMergeProposalResponseRequest.jsonOrThrow(value);
    const roundTripped = paginatedResultAgentMergeProposalResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
