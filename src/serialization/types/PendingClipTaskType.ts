import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { pendingClipTaskType } from '../../api/types/PendingClipTaskType';

export const PendingClipTaskType: core.serialization.Schema<
  PendingClipTaskType.Raw,
  ElevenLabs.PendingClipTaskType
> = pendingClipTaskType;

export declare namespace PendingClipTaskType {
  export type Raw =
    | 'preprocessing'
    | 'speech_import'
    | 'dubbing'
    | 'video_to_music'
    | 'media_generation';
}
