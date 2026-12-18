import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { mediaGenerationCompletedResponseStatus } from '../../api/types/MediaGenerationCompletedResponseStatus';

export const MediaGenerationCompletedResponseStatus: core.serialization.Schema<
  MediaGenerationCompletedResponseStatus.Raw,
  ElevenLabs.MediaGenerationCompletedResponseStatus
> = mediaGenerationCompletedResponseStatus;

export declare namespace MediaGenerationCompletedResponseStatus {
  export type Raw = 'completed';
}
