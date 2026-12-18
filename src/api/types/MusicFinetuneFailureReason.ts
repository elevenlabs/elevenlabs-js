import * as core from '../../core';

export const MusicFinetuneFailureReason = {
  AudioProcessingFailed: 'audio_processing_failed',
  CopyrightViolation: 'copyright_violation',
  TrainingFailed: 'training_failed',
} as const;

export type MusicFinetuneFailureReason =
  (typeof MusicFinetuneFailureReason)[keyof typeof MusicFinetuneFailureReason];

export const musicFinetuneFailureReason: core.serialization.Schema<
  any,
  MusicFinetuneFailureReason
> = core.serialization.enum_(['audio_processing_failed', 'copyright_violation', 'training_failed']);
