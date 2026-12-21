import * as core from '../../core';

export const ModerationStatusResponseModelWarningStatus = {
  Warning: 'warning',
  WarningCleared: 'warning_cleared',
} as const;

export type ModerationStatusResponseModelWarningStatus =
  (typeof ModerationStatusResponseModelWarningStatus)[keyof typeof ModerationStatusResponseModelWarningStatus];

export const moderationStatusResponseModelWarningStatus: core.serialization.Schema<
  any,
  ModerationStatusResponseModelWarningStatus
> = core.serialization.enum_(['warning', 'warning_cleared']);
