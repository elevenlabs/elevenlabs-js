import { describe, it, expect } from '@jest/globals';
import {
  bodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePost,
  bodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePostRequest,
  bodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePostResponse,
} from '../../../../../../../../src/api/resources/agents/resources/branches/types/BodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePost', () => {
  it('round-trips fully populated', () => {
    const value = {
      conflictResolutions: [
        { conflictId: 'test-value', choice: 'source', customValue: 'test-value' },
      ],
      branchTipId: 'test-value',
      sourceTipId: 'test-value',
    } as never;
    const wire =
      bodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit conflictResolutions', () => {
    const value = { branchTipId: 'test-value', sourceTipId: 'test-value' } as never;
    const wire =
      bodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit branchTipId', () => {
    const value = {
      conflictResolutions: [
        { conflictId: 'test-value', choice: 'source', customValue: 'test-value' },
      ],
      sourceTipId: 'test-value',
    } as never;
    const wire =
      bodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sourceTipId', () => {
    const value = {
      conflictResolutions: [
        { conflictId: 'test-value', choice: 'source', customValue: 'test-value' },
      ],
      branchTipId: 'test-value',
    } as never;
    const wire =
      bodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
});
