import { describe, it, expect } from '@jest/globals';
import {
  agentBranchSummary,
  agentBranchSummaryRequest,
  agentBranchSummaryResponse,
} from '../../../../src/api/types/AgentBranchSummary';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentBranchSummary', () => {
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
      parentBranchId: 'test-value',
      baseBranchId: 'test-value',
      draftExists: true,
      draftCreatedAt: 1,
      draftIsBehindTip: true,
      calls7D: 1,
      commitsAhead: 1,
      commitsBehind: 1,
      mergedIntoBranchId: 'test-value',
    } as never;
    const wire = agentBranchSummaryRequest.jsonOrThrow(value);
    const roundTripped = agentBranchSummaryResponse.parseOrThrow(wire);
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
      parentBranchId: 'test-value',
      baseBranchId: 'test-value',
      draftExists: true,
      draftCreatedAt: 1,
      draftIsBehindTip: true,
      calls7D: 1,
      commitsAhead: 1,
      commitsBehind: 1,
      mergedIntoBranchId: 'test-value',
    } as never;
    const wire = agentBranchSummaryRequest.jsonOrThrow(value);
    const roundTripped = agentBranchSummaryResponse.parseOrThrow(wire);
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
      parentBranchId: 'test-value',
      baseBranchId: 'test-value',
      draftExists: true,
      draftCreatedAt: 1,
      draftIsBehindTip: true,
      calls7D: 1,
      commitsAhead: 1,
      commitsBehind: 1,
      mergedIntoBranchId: 'test-value',
    } as never;
    const wire = agentBranchSummaryRequest.jsonOrThrow(value);
    const roundTripped = agentBranchSummaryResponse.parseOrThrow(wire);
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
      parentBranchId: 'test-value',
      baseBranchId: 'test-value',
      draftExists: true,
      draftCreatedAt: 1,
      draftIsBehindTip: true,
      calls7D: 1,
      commitsAhead: 1,
      commitsBehind: 1,
      mergedIntoBranchId: 'test-value',
    } as never;
    const wire = agentBranchSummaryRequest.jsonOrThrow(value);
    const roundTripped = agentBranchSummaryResponse.parseOrThrow(wire);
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
      parentBranchId: 'test-value',
      baseBranchId: 'test-value',
      draftExists: true,
      draftCreatedAt: 1,
      draftIsBehindTip: true,
      calls7D: 1,
      commitsAhead: 1,
      commitsBehind: 1,
      mergedIntoBranchId: 'test-value',
    } as never;
    const wire = agentBranchSummaryRequest.jsonOrThrow(value);
    const roundTripped = agentBranchSummaryResponse.parseOrThrow(wire);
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
      parentBranchId: 'test-value',
      baseBranchId: 'test-value',
      draftExists: true,
      draftCreatedAt: 1,
      draftIsBehindTip: true,
      calls7D: 1,
      commitsAhead: 1,
      commitsBehind: 1,
      mergedIntoBranchId: 'test-value',
    } as never;
    const wire = agentBranchSummaryRequest.jsonOrThrow(value);
    const roundTripped = agentBranchSummaryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit parentBranchId', () => {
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
      baseBranchId: 'test-value',
      draftExists: true,
      draftCreatedAt: 1,
      draftIsBehindTip: true,
      calls7D: 1,
      commitsAhead: 1,
      commitsBehind: 1,
      mergedIntoBranchId: 'test-value',
    } as never;
    const wire = agentBranchSummaryRequest.jsonOrThrow(value);
    const roundTripped = agentBranchSummaryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit baseBranchId', () => {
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
      parentBranchId: 'test-value',
      draftExists: true,
      draftCreatedAt: 1,
      draftIsBehindTip: true,
      calls7D: 1,
      commitsAhead: 1,
      commitsBehind: 1,
      mergedIntoBranchId: 'test-value',
    } as never;
    const wire = agentBranchSummaryRequest.jsonOrThrow(value);
    const roundTripped = agentBranchSummaryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit draftExists', () => {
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
      parentBranchId: 'test-value',
      baseBranchId: 'test-value',
      draftCreatedAt: 1,
      draftIsBehindTip: true,
      calls7D: 1,
      commitsAhead: 1,
      commitsBehind: 1,
      mergedIntoBranchId: 'test-value',
    } as never;
    const wire = agentBranchSummaryRequest.jsonOrThrow(value);
    const roundTripped = agentBranchSummaryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit draftCreatedAt', () => {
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
      parentBranchId: 'test-value',
      baseBranchId: 'test-value',
      draftExists: true,
      draftIsBehindTip: true,
      calls7D: 1,
      commitsAhead: 1,
      commitsBehind: 1,
      mergedIntoBranchId: 'test-value',
    } as never;
    const wire = agentBranchSummaryRequest.jsonOrThrow(value);
    const roundTripped = agentBranchSummaryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit draftIsBehindTip', () => {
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
      parentBranchId: 'test-value',
      baseBranchId: 'test-value',
      draftExists: true,
      draftCreatedAt: 1,
      calls7D: 1,
      commitsAhead: 1,
      commitsBehind: 1,
      mergedIntoBranchId: 'test-value',
    } as never;
    const wire = agentBranchSummaryRequest.jsonOrThrow(value);
    const roundTripped = agentBranchSummaryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit calls7D', () => {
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
      parentBranchId: 'test-value',
      baseBranchId: 'test-value',
      draftExists: true,
      draftCreatedAt: 1,
      draftIsBehindTip: true,
      commitsAhead: 1,
      commitsBehind: 1,
      mergedIntoBranchId: 'test-value',
    } as never;
    const wire = agentBranchSummaryRequest.jsonOrThrow(value);
    const roundTripped = agentBranchSummaryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit commitsAhead', () => {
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
      parentBranchId: 'test-value',
      baseBranchId: 'test-value',
      draftExists: true,
      draftCreatedAt: 1,
      draftIsBehindTip: true,
      calls7D: 1,
      commitsBehind: 1,
      mergedIntoBranchId: 'test-value',
    } as never;
    const wire = agentBranchSummaryRequest.jsonOrThrow(value);
    const roundTripped = agentBranchSummaryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit commitsBehind', () => {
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
      parentBranchId: 'test-value',
      baseBranchId: 'test-value',
      draftExists: true,
      draftCreatedAt: 1,
      draftIsBehindTip: true,
      calls7D: 1,
      commitsAhead: 1,
      mergedIntoBranchId: 'test-value',
    } as never;
    const wire = agentBranchSummaryRequest.jsonOrThrow(value);
    const roundTripped = agentBranchSummaryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mergedIntoBranchId', () => {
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
      parentBranchId: 'test-value',
      baseBranchId: 'test-value',
      draftExists: true,
      draftCreatedAt: 1,
      draftIsBehindTip: true,
      calls7D: 1,
      commitsAhead: 1,
      commitsBehind: 1,
    } as never;
    const wire = agentBranchSummaryRequest.jsonOrThrow(value);
    const roundTripped = agentBranchSummaryResponse.parseOrThrow(wire);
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
      parentBranchId: 'test-value',
      baseBranchId: 'test-value',
      draftExists: true,
      draftCreatedAt: 1,
      draftIsBehindTip: true,
      calls7D: 1,
      commitsAhead: 1,
      commitsBehind: 1,
      mergedIntoBranchId: 'test-value',
    } as unknown;
    expect(() => agentBranchSummaryRequest.jsonOrThrow(value)).toThrow();
  });
});
