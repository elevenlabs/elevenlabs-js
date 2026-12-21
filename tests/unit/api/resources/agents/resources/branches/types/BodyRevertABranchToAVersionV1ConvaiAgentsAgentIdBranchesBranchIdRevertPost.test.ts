import { describe, it, expect } from '@jest/globals';
import {
  bodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPost,
  bodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPostRequest,
  bodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPostResponse,
} from '../../../../../../../../src/api/resources/agents/resources/branches/types/BodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPost', () => {
  it('round-trips fully populated', () => {
    const value = { versionId: 'test-value', expectedTipVersionId: 'test-value' } as never;
    const wire =
      bodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string versionId', () => {
    const value = { versionId: 42, expectedTipVersionId: 'test-value' } as unknown;
    expect(() =>
      bodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPostRequest.jsonOrThrow(
        value,
      ),
    ).toThrow();
  });
});
