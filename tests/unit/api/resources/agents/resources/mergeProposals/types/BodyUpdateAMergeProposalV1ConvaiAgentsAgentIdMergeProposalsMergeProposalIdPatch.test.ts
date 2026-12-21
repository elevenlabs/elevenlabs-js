import { describe, it, expect } from '@jest/globals';
import {
  bodyUpdateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatch,
  updateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatchRequest,
  updateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatchResponse,
} from '../../../../../../../../src/api/resources/agents/resources/mergeProposals/types/BodyUpdateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatch';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyUpdateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatch', () => {
  it('round-trips fully populated', () => {
    const value = {
      title: 'test-value',
      description: 'test-value',
      requestedReviewerUserIds: ['test-value'],
      close: true,
    } as never;
    const wire =
      updateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatchRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      updateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatchResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit title', () => {
    const value = {
      description: 'test-value',
      requestedReviewerUserIds: ['test-value'],
      close: true,
    } as never;
    const wire =
      updateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatchRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      updateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatchResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      title: 'test-value',
      requestedReviewerUserIds: ['test-value'],
      close: true,
    } as never;
    const wire =
      updateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatchRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      updateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatchResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit requestedReviewerUserIds', () => {
    const value = { title: 'test-value', description: 'test-value', close: true } as never;
    const wire =
      updateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatchRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      updateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatchResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit close', () => {
    const value = {
      title: 'test-value',
      description: 'test-value',
      requestedReviewerUserIds: ['test-value'],
    } as never;
    const wire =
      updateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatchRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      updateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatchResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
});
