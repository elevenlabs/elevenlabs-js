import * as core from '../../core';

export const ReviewStatus = {
  NotRequested: 'not_requested',
  Pending: 'pending',
  Declined: 'declined',
  DeclinedResubmittable: 'declined_resubmittable',
  Allowed: 'allowed',
  AllowedWithChanges: 'allowed_with_changes',
} as const;

export type ReviewStatus = (typeof ReviewStatus)[keyof typeof ReviewStatus];

export const reviewStatus: core.serialization.Schema<any, ReviewStatus> = core.serialization.enum_([
  'not_requested',
  'pending',
  'declined',
  'declined_resubmittable',
  'allowed',
  'allowed_with_changes',
]);
