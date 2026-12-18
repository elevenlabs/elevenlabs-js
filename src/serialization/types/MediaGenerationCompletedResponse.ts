import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mediaGenerationCompletedResponseRequest,
  mediaGenerationCompletedResponseResponse,
} from '../../api/types/MediaGenerationCompletedResponse';
import type { MediaGenerationCompletedResponseStatus } from './MediaGenerationCompletedResponseStatus';

export const MediaGenerationCompletedResponse: core.serialization.Schema<
  MediaGenerationCompletedResponse.Raw,
  ElevenLabs.MediaGenerationCompletedResponse
> = mediaGenerationCompletedResponseResponse as unknown as core.serialization.Schema<
  MediaGenerationCompletedResponse.Raw,
  ElevenLabs.MediaGenerationCompletedResponse
>;

export declare namespace MediaGenerationCompletedResponse {
  export interface Raw {
    id: string;
    status: MediaGenerationCompletedResponseStatus.Raw;
    content_url: string;
    content_mime_type: string;
  }
}
