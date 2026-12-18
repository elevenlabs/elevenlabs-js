import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mediaGenerationInProgressResponseRequest,
  mediaGenerationInProgressResponseResponse,
} from '../../api/types/MediaGenerationInProgressResponse';
import type { MediaGenerationInProgressResponseStatus } from './MediaGenerationInProgressResponseStatus';

export const MediaGenerationInProgressResponse: core.serialization.Schema<
  MediaGenerationInProgressResponse.Raw,
  ElevenLabs.MediaGenerationInProgressResponse
> = mediaGenerationInProgressResponseResponse as unknown as core.serialization.Schema<
  MediaGenerationInProgressResponse.Raw,
  ElevenLabs.MediaGenerationInProgressResponse
>;

export declare namespace MediaGenerationInProgressResponse {
  export interface Raw {
    id: string;
    status: MediaGenerationInProgressResponseStatus.Raw;
  }
}
