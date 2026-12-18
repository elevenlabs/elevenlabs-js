import { describe, it, expect } from '@jest/globals';
import {
  bodyMergeAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePost,
  aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePostRequest,
  aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePostResponse,
} from '../../../../../../../../src/api/resources/agents/resources/mergeProposals/types/BodyMergeAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyMergeAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePost', () => {
  it('round-trips fully populated', () => {
    const value = { archiveSourceBranch: true, force: true } as never;
    const wire =
      aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit archiveSourceBranch', () => {
    const value = { force: true } as never;
    const wire =
      aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit force', () => {
    const value = { archiveSourceBranch: true } as never;
    const wire =
      aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
});
