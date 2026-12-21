import { describe, it, expect } from '@jest/globals';
import {
  bodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePost,
  aBranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePostRequest,
  branchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePostResponse,
} from '../../../../../../../../src/api/resources/agents/resources/branches/types/BodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePost', () => {
  it('round-trips fully populated', () => {
    const value = {
      archiveSourceBranch: true,
      force: true,
      conflictResolutions: [
        { conflictId: 'test-value', choice: 'source', customValue: 'test-value' },
      ],
      sourceTipId: 'test-value',
      targetTipId: 'test-value',
    } as never;
    const wire =
      aBranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      branchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit archiveSourceBranch', () => {
    const value = {
      force: true,
      conflictResolutions: [
        { conflictId: 'test-value', choice: 'source', customValue: 'test-value' },
      ],
      sourceTipId: 'test-value',
      targetTipId: 'test-value',
    } as never;
    const wire =
      aBranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      branchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit force', () => {
    const value = {
      archiveSourceBranch: true,
      conflictResolutions: [
        { conflictId: 'test-value', choice: 'source', customValue: 'test-value' },
      ],
      sourceTipId: 'test-value',
      targetTipId: 'test-value',
    } as never;
    const wire =
      aBranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      branchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit conflictResolutions', () => {
    const value = {
      archiveSourceBranch: true,
      force: true,
      sourceTipId: 'test-value',
      targetTipId: 'test-value',
    } as never;
    const wire =
      aBranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      branchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sourceTipId', () => {
    const value = {
      archiveSourceBranch: true,
      force: true,
      conflictResolutions: [
        { conflictId: 'test-value', choice: 'source', customValue: 'test-value' },
      ],
      targetTipId: 'test-value',
    } as never;
    const wire =
      aBranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      branchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit targetTipId', () => {
    const value = {
      archiveSourceBranch: true,
      force: true,
      conflictResolutions: [
        { conflictId: 'test-value', choice: 'source', customValue: 'test-value' },
      ],
      sourceTipId: 'test-value',
    } as never;
    const wire =
      aBranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      branchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
});
