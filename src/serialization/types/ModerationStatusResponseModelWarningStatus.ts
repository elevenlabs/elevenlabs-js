import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { moderationStatusResponseModelWarningStatus } from '../../api/types/ModerationStatusResponseModelWarningStatus';

export const ModerationStatusResponseModelWarningStatus: core.serialization.Schema<
  ModerationStatusResponseModelWarningStatus.Raw,
  ElevenLabs.ModerationStatusResponseModelWarningStatus
> = moderationStatusResponseModelWarningStatus;

export declare namespace ModerationStatusResponseModelWarningStatus {
  export type Raw = 'warning' | 'warning_cleared';
}
