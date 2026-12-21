import { describe, it, expect } from '@jest/globals';
import {
  agentBranchResponse,
  agentBranchResponseRequest,
  agentBranchResponseResponse,
} from '../../../../src/api/types/AgentBranchResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentBranchResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      agentId: 'test-value',
      description: 'test-value',
      createdAt: 1,
      lastCommittedAt: 1,
      isArchived: true,
      protectionStatus: 'writer_perms_required',
      autoRebase: true,
      syncStatus: { branchId: 'test-value', lastAttempt: { outcome: 'succeeded', attemptedAt: 1 } },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      currentLivePercentage: 1,
      parentBranch: { id: 'test-value', name: 'test-value' },
      mostRecentVersions: [
        {
          id: 'test-value',
          agentId: 'test-value',
          branchId: 'test-value',
          versionDescription: 'test-value',
          seqNoInBranch: 1,
          timeCommittedSecs: 1,
          parents: {
            inBranchParentId: 'test-value',
            outOfBranchParentId: 'test-value',
            mergedIntoBranchId: 'test-value',
            mergedFromBranchId: 'test-value',
            mergedFromVersionId: 'test-value',
            rebasedFromVersionId: 'test-value',
          },
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          mergedAuthors: [
            {
              isCreator: true,
              creatorName: 'test-value',
              creatorEmail: 'test-value',
              role: 'admin',
            },
          ],
        },
      ],
    } as never;
    const wire = agentBranchResponseRequest.jsonOrThrow(value);
    const roundTripped = agentBranchResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit protectionStatus', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      agentId: 'test-value',
      description: 'test-value',
      createdAt: 1,
      lastCommittedAt: 1,
      isArchived: true,
      autoRebase: true,
      syncStatus: { branchId: 'test-value', lastAttempt: { outcome: 'succeeded', attemptedAt: 1 } },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      currentLivePercentage: 1,
      parentBranch: { id: 'test-value', name: 'test-value' },
      mostRecentVersions: [
        {
          id: 'test-value',
          agentId: 'test-value',
          branchId: 'test-value',
          versionDescription: 'test-value',
          seqNoInBranch: 1,
          timeCommittedSecs: 1,
          parents: {
            inBranchParentId: 'test-value',
            outOfBranchParentId: 'test-value',
            mergedIntoBranchId: 'test-value',
            mergedFromBranchId: 'test-value',
            mergedFromVersionId: 'test-value',
            rebasedFromVersionId: 'test-value',
          },
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          mergedAuthors: [
            {
              isCreator: true,
              creatorName: 'test-value',
              creatorEmail: 'test-value',
              role: 'admin',
            },
          ],
        },
      ],
    } as never;
    const wire = agentBranchResponseRequest.jsonOrThrow(value);
    const roundTripped = agentBranchResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit autoRebase', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      agentId: 'test-value',
      description: 'test-value',
      createdAt: 1,
      lastCommittedAt: 1,
      isArchived: true,
      protectionStatus: 'writer_perms_required',
      syncStatus: { branchId: 'test-value', lastAttempt: { outcome: 'succeeded', attemptedAt: 1 } },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      currentLivePercentage: 1,
      parentBranch: { id: 'test-value', name: 'test-value' },
      mostRecentVersions: [
        {
          id: 'test-value',
          agentId: 'test-value',
          branchId: 'test-value',
          versionDescription: 'test-value',
          seqNoInBranch: 1,
          timeCommittedSecs: 1,
          parents: {
            inBranchParentId: 'test-value',
            outOfBranchParentId: 'test-value',
            mergedIntoBranchId: 'test-value',
            mergedFromBranchId: 'test-value',
            mergedFromVersionId: 'test-value',
            rebasedFromVersionId: 'test-value',
          },
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          mergedAuthors: [
            {
              isCreator: true,
              creatorName: 'test-value',
              creatorEmail: 'test-value',
              role: 'admin',
            },
          ],
        },
      ],
    } as never;
    const wire = agentBranchResponseRequest.jsonOrThrow(value);
    const roundTripped = agentBranchResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit syncStatus', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      agentId: 'test-value',
      description: 'test-value',
      createdAt: 1,
      lastCommittedAt: 1,
      isArchived: true,
      protectionStatus: 'writer_perms_required',
      autoRebase: true,
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      currentLivePercentage: 1,
      parentBranch: { id: 'test-value', name: 'test-value' },
      mostRecentVersions: [
        {
          id: 'test-value',
          agentId: 'test-value',
          branchId: 'test-value',
          versionDescription: 'test-value',
          seqNoInBranch: 1,
          timeCommittedSecs: 1,
          parents: {
            inBranchParentId: 'test-value',
            outOfBranchParentId: 'test-value',
            mergedIntoBranchId: 'test-value',
            mergedFromBranchId: 'test-value',
            mergedFromVersionId: 'test-value',
            rebasedFromVersionId: 'test-value',
          },
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          mergedAuthors: [
            {
              isCreator: true,
              creatorName: 'test-value',
              creatorEmail: 'test-value',
              role: 'admin',
            },
          ],
        },
      ],
    } as never;
    const wire = agentBranchResponseRequest.jsonOrThrow(value);
    const roundTripped = agentBranchResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit accessInfo', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      agentId: 'test-value',
      description: 'test-value',
      createdAt: 1,
      lastCommittedAt: 1,
      isArchived: true,
      protectionStatus: 'writer_perms_required',
      autoRebase: true,
      syncStatus: { branchId: 'test-value', lastAttempt: { outcome: 'succeeded', attemptedAt: 1 } },
      currentLivePercentage: 1,
      parentBranch: { id: 'test-value', name: 'test-value' },
      mostRecentVersions: [
        {
          id: 'test-value',
          agentId: 'test-value',
          branchId: 'test-value',
          versionDescription: 'test-value',
          seqNoInBranch: 1,
          timeCommittedSecs: 1,
          parents: {
            inBranchParentId: 'test-value',
            outOfBranchParentId: 'test-value',
            mergedIntoBranchId: 'test-value',
            mergedFromBranchId: 'test-value',
            mergedFromVersionId: 'test-value',
            rebasedFromVersionId: 'test-value',
          },
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          mergedAuthors: [
            {
              isCreator: true,
              creatorName: 'test-value',
              creatorEmail: 'test-value',
              role: 'admin',
            },
          ],
        },
      ],
    } as never;
    const wire = agentBranchResponseRequest.jsonOrThrow(value);
    const roundTripped = agentBranchResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit currentLivePercentage', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      agentId: 'test-value',
      description: 'test-value',
      createdAt: 1,
      lastCommittedAt: 1,
      isArchived: true,
      protectionStatus: 'writer_perms_required',
      autoRebase: true,
      syncStatus: { branchId: 'test-value', lastAttempt: { outcome: 'succeeded', attemptedAt: 1 } },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      parentBranch: { id: 'test-value', name: 'test-value' },
      mostRecentVersions: [
        {
          id: 'test-value',
          agentId: 'test-value',
          branchId: 'test-value',
          versionDescription: 'test-value',
          seqNoInBranch: 1,
          timeCommittedSecs: 1,
          parents: {
            inBranchParentId: 'test-value',
            outOfBranchParentId: 'test-value',
            mergedIntoBranchId: 'test-value',
            mergedFromBranchId: 'test-value',
            mergedFromVersionId: 'test-value',
            rebasedFromVersionId: 'test-value',
          },
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          mergedAuthors: [
            {
              isCreator: true,
              creatorName: 'test-value',
              creatorEmail: 'test-value',
              role: 'admin',
            },
          ],
        },
      ],
    } as never;
    const wire = agentBranchResponseRequest.jsonOrThrow(value);
    const roundTripped = agentBranchResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit parentBranch', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      agentId: 'test-value',
      description: 'test-value',
      createdAt: 1,
      lastCommittedAt: 1,
      isArchived: true,
      protectionStatus: 'writer_perms_required',
      autoRebase: true,
      syncStatus: { branchId: 'test-value', lastAttempt: { outcome: 'succeeded', attemptedAt: 1 } },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      currentLivePercentage: 1,
      mostRecentVersions: [
        {
          id: 'test-value',
          agentId: 'test-value',
          branchId: 'test-value',
          versionDescription: 'test-value',
          seqNoInBranch: 1,
          timeCommittedSecs: 1,
          parents: {
            inBranchParentId: 'test-value',
            outOfBranchParentId: 'test-value',
            mergedIntoBranchId: 'test-value',
            mergedFromBranchId: 'test-value',
            mergedFromVersionId: 'test-value',
            rebasedFromVersionId: 'test-value',
          },
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          mergedAuthors: [
            {
              isCreator: true,
              creatorName: 'test-value',
              creatorEmail: 'test-value',
              role: 'admin',
            },
          ],
        },
      ],
    } as never;
    const wire = agentBranchResponseRequest.jsonOrThrow(value);
    const roundTripped = agentBranchResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mostRecentVersions', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      agentId: 'test-value',
      description: 'test-value',
      createdAt: 1,
      lastCommittedAt: 1,
      isArchived: true,
      protectionStatus: 'writer_perms_required',
      autoRebase: true,
      syncStatus: { branchId: 'test-value', lastAttempt: { outcome: 'succeeded', attemptedAt: 1 } },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      currentLivePercentage: 1,
      parentBranch: { id: 'test-value', name: 'test-value' },
    } as never;
    const wire = agentBranchResponseRequest.jsonOrThrow(value);
    const roundTripped = agentBranchResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
      name: 'test-value',
      agentId: 'test-value',
      description: 'test-value',
      createdAt: 1,
      lastCommittedAt: 1,
      isArchived: true,
      protectionStatus: 'writer_perms_required',
      autoRebase: true,
      syncStatus: { branchId: 'test-value', lastAttempt: { outcome: 'succeeded', attemptedAt: 1 } },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      currentLivePercentage: 1,
      parentBranch: { id: 'test-value', name: 'test-value' },
      mostRecentVersions: [
        {
          id: 'test-value',
          agentId: 'test-value',
          branchId: 'test-value',
          versionDescription: 'test-value',
          seqNoInBranch: 1,
          timeCommittedSecs: 1,
          parents: {
            inBranchParentId: 'test-value',
            outOfBranchParentId: 'test-value',
            mergedIntoBranchId: 'test-value',
            mergedFromBranchId: 'test-value',
            mergedFromVersionId: 'test-value',
            rebasedFromVersionId: 'test-value',
          },
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          mergedAuthors: [
            {
              isCreator: true,
              creatorName: 'test-value',
              creatorEmail: 'test-value',
              role: 'admin',
            },
          ],
        },
      ],
    } as unknown;
    expect(() => agentBranchResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
