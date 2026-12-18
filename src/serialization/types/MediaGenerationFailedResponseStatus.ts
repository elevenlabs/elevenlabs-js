import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { mediaGenerationFailedResponseStatus } from '../../api/types/MediaGenerationFailedResponseStatus';

export const MediaGenerationFailedResponseStatus: core.serialization.Schema<
  MediaGenerationFailedResponseStatus.Raw,
  ElevenLabs.MediaGenerationFailedResponseStatus
> = mediaGenerationFailedResponseStatus;

export declare namespace MediaGenerationFailedResponseStatus {
  export type Raw = 'failed';
}
