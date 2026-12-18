import * as core from '../../core';

export const ReviewResponseModelReviewStatus = {
  Approved: 'approved',
  EditsRequired: 'edits_required',
  Rejected: 'rejected',
} as const;

export type ReviewResponseModelReviewStatus =
  (typeof ReviewResponseModelReviewStatus)[keyof typeof ReviewResponseModelReviewStatus];

export const reviewResponseModelReviewStatus: core.serialization.Schema<
  any,
  ReviewResponseModelReviewStatus
> = core.serialization.enum_(['approved', 'edits_required', 'rejected']);
