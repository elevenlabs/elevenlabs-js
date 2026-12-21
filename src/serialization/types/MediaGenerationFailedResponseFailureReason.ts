import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { mediaGenerationFailedResponseFailureReason } from '../../api/types/MediaGenerationFailedResponseFailureReason';

export const MediaGenerationFailedResponseFailureReason: core.serialization.Schema<
  MediaGenerationFailedResponseFailureReason.Raw,
  ElevenLabs.MediaGenerationFailedResponseFailureReason
> = mediaGenerationFailedResponseFailureReason;

export declare namespace MediaGenerationFailedResponseFailureReason {
  export type Raw =
    | 'timeout'
    | 'model_error'
    | 'moderated'
    | 'invalid_parameters'
    | 'dependency_failed'
    | 'charging_failed'
    | 'internal_error';
}
