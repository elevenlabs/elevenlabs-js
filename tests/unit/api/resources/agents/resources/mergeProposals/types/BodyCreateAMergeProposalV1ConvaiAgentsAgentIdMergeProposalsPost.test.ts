import { describe, it, expect } from '@jest/globals';
import {
  bodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPost,
  bodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPostRequest,
  bodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPostResponse,
} from '../../../../../../../../src/api/resources/agents/resources/mergeProposals/types/BodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      sourceBranchId: 'test-value',
      targetBranchId: 'test-value',
      title: 'test-value',
      description: 'test-value',
      requestedReviewerUserIds: ['test-value'],
      issueId: 'test-value',
      triageTicketId: 'test-value',
    } as never;
    const wire =
      bodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      sourceBranchId: 'test-value',
      targetBranchId: 'test-value',
      title: 'test-value',
      requestedReviewerUserIds: ['test-value'],
      issueId: 'test-value',
      triageTicketId: 'test-value',
    } as never;
    const wire =
      bodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit requestedReviewerUserIds', () => {
    const value = {
      sourceBranchId: 'test-value',
      targetBranchId: 'test-value',
      title: 'test-value',
      description: 'test-value',
      issueId: 'test-value',
      triageTicketId: 'test-value',
    } as never;
    const wire =
      bodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit issueId', () => {
    const value = {
      sourceBranchId: 'test-value',
      targetBranchId: 'test-value',
      title: 'test-value',
      description: 'test-value',
      requestedReviewerUserIds: ['test-value'],
      triageTicketId: 'test-value',
    } as never;
    const wire =
      bodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit triageTicketId', () => {
    const value = {
      sourceBranchId: 'test-value',
      targetBranchId: 'test-value',
      title: 'test-value',
      description: 'test-value',
      requestedReviewerUserIds: ['test-value'],
      issueId: 'test-value',
    } as never;
    const wire =
      bodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string sourceBranchId', () => {
    const value = {
      sourceBranchId: 42,
      targetBranchId: 'test-value',
      title: 'test-value',
      description: 'test-value',
      requestedReviewerUserIds: ['test-value'],
      issueId: 'test-value',
      triageTicketId: 'test-value',
    } as unknown;
    expect(() =>
      bodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPostRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
