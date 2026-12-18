import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mediaGenerationCreateResponseRequest,
  mediaGenerationCreateResponseResponse,
} from '../../api/types/MediaGenerationCreateResponse';
import type { MediaGenerationCreateResponseStatus } from './MediaGenerationCreateResponseStatus';

export const MediaGenerationCreateResponse: core.serialization.Schema<
  MediaGenerationCreateResponse.Raw,
  ElevenLabs.MediaGenerationCreateResponse
> = mediaGenerationCreateResponseResponse;

export declare namespace MediaGenerationCreateResponse {
  export interface Raw {
    id: string;
    status: MediaGenerationCreateResponseStatus.Raw;
  }
}
