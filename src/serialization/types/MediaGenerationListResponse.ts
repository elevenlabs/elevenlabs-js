import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mediaGenerationListResponseRequest,
  mediaGenerationListResponseResponse,
} from '../../api/types/MediaGenerationListResponse';
import type { MediaGenerationResponse } from './MediaGenerationResponse';

export const MediaGenerationListResponse: core.serialization.Schema<
  MediaGenerationListResponse.Raw,
  ElevenLabs.MediaGenerationListResponse
> = mediaGenerationListResponseResponse;

export declare namespace MediaGenerationListResponse {
  export interface Raw {
    generations: MediaGenerationResponse.Raw[];
    next_cursor: string | null;
    has_more?: boolean | null;
  }
}
