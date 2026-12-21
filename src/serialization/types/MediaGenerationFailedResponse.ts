import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mediaGenerationFailedResponseRequest,
  mediaGenerationFailedResponseResponse,
} from '../../api/types/MediaGenerationFailedResponse';
import type { MediaGenerationFailedResponseFailureReason } from './MediaGenerationFailedResponseFailureReason';
import type { MediaGenerationFailedResponseStatus } from './MediaGenerationFailedResponseStatus';

export const MediaGenerationFailedResponse: core.serialization.Schema<
  MediaGenerationFailedResponse.Raw,
  ElevenLabs.MediaGenerationFailedResponse
> = mediaGenerationFailedResponseResponse as unknown as core.serialization.Schema<
  MediaGenerationFailedResponse.Raw,
  ElevenLabs.MediaGenerationFailedResponse
>;

export declare namespace MediaGenerationFailedResponse {
  export interface Raw {
    id: string;
    status: MediaGenerationFailedResponseStatus.Raw;
    failure_reason: MediaGenerationFailedResponseFailureReason.Raw;
    error_message: string;
  }
}
