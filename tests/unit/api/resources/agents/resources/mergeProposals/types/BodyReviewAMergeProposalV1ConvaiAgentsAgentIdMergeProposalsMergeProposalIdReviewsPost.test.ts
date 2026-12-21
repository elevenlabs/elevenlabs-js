import { describe, it, expect } from '@jest/globals';
import {
  bodyReviewAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPost,
  aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPostRequest,
  aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPostResponse,
} from '../../../../../../../../src/api/resources/agents/resources/mergeProposals/types/BodyReviewAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyReviewAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPost', () => {
  it('round-trips fully populated', () => {
    const value = { state: 'approved', comment: 'test-value' } as never;
    const wire =
      aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit comment', () => {
    const value = { state: 'approved' } as never;
    const wire =
      aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
});
