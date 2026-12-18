import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { musicFinetuneFailureReason } from '../../api/types/MusicFinetuneFailureReason';

export const MusicFinetuneFailureReason: core.serialization.Schema<
  MusicFinetuneFailureReason.Raw,
  ElevenLabs.MusicFinetuneFailureReason
> = musicFinetuneFailureReason;

export declare namespace MusicFinetuneFailureReason {
  export type Raw = 'audio_processing_failed' | 'copyright_violation' | 'training_failed';
}
