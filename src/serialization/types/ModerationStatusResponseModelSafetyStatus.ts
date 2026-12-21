import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { moderationStatusResponseModelSafetyStatus } from '../../api/types/ModerationStatusResponseModelSafetyStatus';

export const ModerationStatusResponseModelSafetyStatus: core.serialization.Schema<
  ModerationStatusResponseModelSafetyStatus.Raw,
  ElevenLabs.ModerationStatusResponseModelSafetyStatus
> = moderationStatusResponseModelSafetyStatus;

export declare namespace ModerationStatusResponseModelSafetyStatus {
  export type Raw = 'appeal_approved' | 'appeal_denied' | 'false_positive';
}
