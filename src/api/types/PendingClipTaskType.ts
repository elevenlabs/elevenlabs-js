import * as core from '../../core';

export const PendingClipTaskType = {
  Preprocessing: 'preprocessing',
  SpeechImport: 'speech_import',
  Dubbing: 'dubbing',
  VideoToMusic: 'video_to_music',
  MediaGeneration: 'media_generation',
} as const;

export type PendingClipTaskType = (typeof PendingClipTaskType)[keyof typeof PendingClipTaskType];

export const pendingClipTaskType: core.serialization.Schema<any, PendingClipTaskType> =
  core.serialization.enum_([
    'preprocessing',
    'speech_import',
    'dubbing',
    'video_to_music',
    'media_generation',
  ]);
