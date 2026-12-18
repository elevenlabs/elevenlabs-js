import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { voiceLabellingStatus } from '../../api/types/VoiceLabellingStatus';

export const VoiceLabellingStatus: core.serialization.Schema<
  VoiceLabellingStatus.Raw,
  ElevenLabs.VoiceLabellingStatus
> = voiceLabellingStatus;

export declare namespace VoiceLabellingStatus {
  export type Raw = 'in_review' | 'review_complete';
}
