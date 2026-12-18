import { describe, it, expect } from '@jest/globals';
import {
  bodyCommentOnAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPost,
  aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPostRequest,
  aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPostResponse,
} from '../../../../../../../../src/api/resources/agents/resources/mergeProposals/types/BodyCommentOnAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyCommentOnAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPost', () => {
  it('round-trips fully populated', () => {
    const value = { body: 'test-value' } as never;
    const wire =
      aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string body', () => {
    const value = { body: 42 } as unknown;
    expect(() =>
      aMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPostRequest.jsonOrThrow(
        value,
      ),
    ).toThrow();
  });
});
