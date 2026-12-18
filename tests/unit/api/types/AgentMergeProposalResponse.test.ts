import { describe, it, expect } from '@jest/globals';
import {
  agentMergeProposalResponse,
  agentMergeProposalResponseRequest,
  agentMergeProposalResponseResponse,
} from '../../../../src/api/types/AgentMergeProposalResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentMergeProposalResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      agentId: 'test-value',
      sourceBranchId: 'test-value',
      targetBranchId: 'test-value',
      sourceTipVersionIdAtCreation: 'test-value',
      title: 'test-value',
      description: 'test-value',
      requestedReviewerUserIds: ['test-value'],
      reviews: [
        {
          userId: 'test-value',
          state: 'approved',
          submittedAt: 1,
          comment: 'test-value',
          reviewerRole: 'admin',
        },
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
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
    } as never;
    const wire = agentMergeProposalResponseRequest.jsonOrThrow(value);
    const roundTripped = agentMergeProposalResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      id: 'test-value',
      agentId: 'test-value',
      sourceBranchId: 'test-value',
      targetBranchId: 'test-value',
      sourceTipVersionIdAtCreation: 'test-value',
      title: 'test-value',
      requestedReviewerUserIds: ['test-value'],
      reviews: [
        {
          userId: 'test-value',
          state: 'approved',
          submittedAt: 1,
          comment: 'test-value',
          reviewerRole: 'admin',
        },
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
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
    } as never;
    const wire = agentMergeProposalResponseRequest.jsonOrThrow(value);
    const roundTripped = agentMergeProposalResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit requestedReviewerUserIds', () => {
    const value = {
      id: 'test-value',
      agentId: 'test-value',
      sourceBranchId: 'test-value',
      targetBranchId: 'test-value',
      sourceTipVersionIdAtCreation: 'test-value',
      title: 'test-value',
      description: 'test-value',
      reviews: [
        {
          userId: 'test-value',
          state: 'approved',
          submittedAt: 1,
          comment: 'test-value',
          reviewerRole: 'admin',
        },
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
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
    } as never;
    const wire = agentMergeProposalResponseRequest.jsonOrThrow(value);
    const roundTripped = agentMergeProposalResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit reviews', () => {
    const value = {
      id: 'test-value',
      agentId: 'test-value',
      sourceBranchId: 'test-value',
      targetBranchId: 'test-value',
      sourceTipVersionIdAtCreation: 'test-value',
      title: 'test-value',
      description: 'test-value',
      requestedReviewerUserIds: ['test-value'],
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
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
    } as never;
    const wire = agentMergeProposalResponseRequest.jsonOrThrow(value);
    const roundTripped = agentMergeProposalResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit comments', () => {
    const value = {
      id: 'test-value',
      agentId: 'test-value',
      sourceBranchId: 'test-value',
      targetBranchId: 'test-value',
      sourceTipVersionIdAtCreation: 'test-value',
      title: 'test-value',
      description: 'test-value',
      requestedReviewerUserIds: ['test-value'],
      reviews: [
        {
          userId: 'test-value',
          state: 'approved',
          submittedAt: 1,
          comment: 'test-value',
          reviewerRole: 'admin',
        },
      ],
      outcome: { status: 'open' },
      createdAt: 1,
      updatedAt: 1,
      authorUserId: 'test-value',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
    } as never;
    const wire = agentMergeProposalResponseRequest.jsonOrThrow(value);
    const roundTripped = agentMergeProposalResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit outcome', () => {
    const value = {
      id: 'test-value',
      agentId: 'test-value',
      sourceBranchId: 'test-value',
      targetBranchId: 'test-value',
      sourceTipVersionIdAtCreation: 'test-value',
      title: 'test-value',
      description: 'test-value',
      requestedReviewerUserIds: ['test-value'],
      reviews: [
        {
          userId: 'test-value',
          state: 'approved',
          submittedAt: 1,
          comment: 'test-value',
          reviewerRole: 'admin',
        },
      ],
      comments: [{ id: 'test-value', userId: 'test-value', body: 'test-value', createdAt: 1 }],
      createdAt: 1,
      updatedAt: 1,
      authorUserId: 'test-value',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
    } as never;
    const wire = agentMergeProposalResponseRequest.jsonOrThrow(value);
    const roundTripped = agentMergeProposalResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit authorUserId', () => {
    const value = {
      id: 'test-value',
      agentId: 'test-value',
      sourceBranchId: 'test-value',
      targetBranchId: 'test-value',
      sourceTipVersionIdAtCreation: 'test-value',
      title: 'test-value',
      description: 'test-value',
      requestedReviewerUserIds: ['test-value'],
      reviews: [
        {
          userId: 'test-value',
          state: 'approved',
          submittedAt: 1,
          comment: 'test-value',
          reviewerRole: 'admin',
        },
      ],
      comments: [{ id: 'test-value', userId: 'test-value', body: 'test-value', createdAt: 1 }],
      outcome: { status: 'open' },
      createdAt: 1,
      updatedAt: 1,
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
    } as never;
    const wire = agentMergeProposalResponseRequest.jsonOrThrow(value);
    const roundTripped = agentMergeProposalResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit accessInfo', () => {
    const value = {
      id: 'test-value',
      agentId: 'test-value',
      sourceBranchId: 'test-value',
      targetBranchId: 'test-value',
      sourceTipVersionIdAtCreation: 'test-value',
      title: 'test-value',
      description: 'test-value',
      requestedReviewerUserIds: ['test-value'],
      reviews: [
        {
          userId: 'test-value',
          state: 'approved',
          submittedAt: 1,
          comment: 'test-value',
          reviewerRole: 'admin',
        },
      ],
      comments: [{ id: 'test-value', userId: 'test-value', body: 'test-value', createdAt: 1 }],
      outcome: { status: 'open' },
      createdAt: 1,
      updatedAt: 1,
      authorUserId: 'test-value',
    } as never;
    const wire = agentMergeProposalResponseRequest.jsonOrThrow(value);
    const roundTripped = agentMergeProposalResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
      agentId: 'test-value',
      sourceBranchId: 'test-value',
      targetBranchId: 'test-value',
      sourceTipVersionIdAtCreation: 'test-value',
      title: 'test-value',
      description: 'test-value',
      requestedReviewerUserIds: ['test-value'],
      reviews: [
        {
          userId: 'test-value',
          state: 'approved',
          submittedAt: 1,
          comment: 'test-value',
          reviewerRole: 'admin',
        },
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
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
    } as unknown;
    expect(() => agentMergeProposalResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
