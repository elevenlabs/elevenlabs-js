import { describe, it, expect } from '@jest/globals';
import {
  mergeProposalReview,
  mergeProposalReviewRequest,
  mergeProposalReviewResponse,
} from '../../../../src/api/types/MergeProposalReview';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('MergeProposalReview', () => {
  it('round-trips fully populated', () => {
    const value = {
      userId: 'test-value',
      state: 'approved',
      submittedAt: 1,
      comment: 'test-value',
      reviewerRole: 'admin',
    } as never;
    const wire = mergeProposalReviewRequest.jsonOrThrow(value);
    const roundTripped = mergeProposalReviewResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit comment', () => {
    const value = {
      userId: 'test-value',
      state: 'approved',
      submittedAt: 1,
      reviewerRole: 'admin',
    } as never;
    const wire = mergeProposalReviewRequest.jsonOrThrow(value);
    const roundTripped = mergeProposalReviewResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit reviewerRole', () => {
    const value = {
      userId: 'test-value',
      state: 'approved',
      submittedAt: 1,
      comment: 'test-value',
    } as never;
    const wire = mergeProposalReviewRequest.jsonOrThrow(value);
    const roundTripped = mergeProposalReviewResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string userId', () => {
    const value = {
      userId: 42,
      state: 'approved',
      submittedAt: 1,
      comment: 'test-value',
      reviewerRole: 'admin',
    } as unknown;
    expect(() => mergeProposalReviewRequest.jsonOrThrow(value)).toThrow();
  });
});
