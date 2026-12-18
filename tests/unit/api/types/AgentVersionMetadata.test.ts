import { describe, it, expect } from '@jest/globals';
import {
  agentVersionMetadata,
  agentVersionMetadataRequest,
  agentVersionMetadataResponse,
} from '../../../../src/api/types/AgentVersionMetadata';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentVersionMetadata', () => {
  it('round-trips fully populated', () => {
    const value = {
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
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      mergedAuthors: [
        {
          isCreator: true,
          creatorName: 'test-value',
          creatorEmail: 'test-value',
          role: 'admin',
          anonymousAccessLevelOverride: 'admin',
          accessSource: 'creator',
        },
      ],
    } as never;
    const wire = agentVersionMetadataRequest.jsonOrThrow(value);
    const roundTripped = agentVersionMetadataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit accessInfo', () => {
    const value = {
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
      mergedAuthors: [
        {
          isCreator: true,
          creatorName: 'test-value',
          creatorEmail: 'test-value',
          role: 'admin',
          anonymousAccessLevelOverride: 'admin',
          accessSource: 'creator',
        },
      ],
    } as never;
    const wire = agentVersionMetadataRequest.jsonOrThrow(value);
    const roundTripped = agentVersionMetadataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mergedAuthors', () => {
    const value = {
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
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
    } as never;
    const wire = agentVersionMetadataRequest.jsonOrThrow(value);
    const roundTripped = agentVersionMetadataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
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
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      mergedAuthors: [
        {
          isCreator: true,
          creatorName: 'test-value',
          creatorEmail: 'test-value',
          role: 'admin',
          anonymousAccessLevelOverride: 'admin',
          accessSource: 'creator',
        },
      ],
    } as unknown;
    expect(() => agentVersionMetadataRequest.jsonOrThrow(value)).toThrow();
  });
});
