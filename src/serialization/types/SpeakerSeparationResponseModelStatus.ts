import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { speakerSeparationResponseModelStatus } from '../../api/types/SpeakerSeparationResponseModelStatus';

export const SpeakerSeparationResponseModelStatus: core.serialization.Schema<
  SpeakerSeparationResponseModelStatus.Raw,
  ElevenLabs.SpeakerSeparationResponseModelStatus
> = speakerSeparationResponseModelStatus;

export declare namespace SpeakerSeparationResponseModelStatus {
  export type Raw = 'not_started' | 'pending' | 'completed' | 'failed';
}
