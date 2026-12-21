import * as core from '../../core';

export const ModerationStatusResponseModelSafetyStatus = {
  AppealApproved: 'appeal_approved',
  AppealDenied: 'appeal_denied',
  FalsePositive: 'false_positive',
} as const;

export type ModerationStatusResponseModelSafetyStatus =
  (typeof ModerationStatusResponseModelSafetyStatus)[keyof typeof ModerationStatusResponseModelSafetyStatus];

export const moderationStatusResponseModelSafetyStatus: core.serialization.Schema<
  any,
  ModerationStatusResponseModelSafetyStatus
> = core.serialization.enum_(['appeal_approved', 'appeal_denied', 'false_positive']);
