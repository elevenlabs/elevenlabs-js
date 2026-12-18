import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mediaGenerationResponseRequest,
  mediaGenerationResponseResponse,
} from '../../api/types/MediaGenerationResponse';
import type { MediaGenerationCompletedResponse as _MediaGenerationCompletedResponse } from './MediaGenerationCompletedResponse';
import type { MediaGenerationFailedResponse as _MediaGenerationFailedResponse } from './MediaGenerationFailedResponse';
import type { MediaGenerationInProgressResponse as _MediaGenerationInProgressResponse } from './MediaGenerationInProgressResponse';

export const MediaGenerationResponse: core.serialization.Schema<
  MediaGenerationResponse.Raw,
  ElevenLabs.MediaGenerationResponse
> = mediaGenerationResponseResponse;

export declare namespace MediaGenerationResponse {
  export type Raw =
    | MediaGenerationResponse.Completed
    | MediaGenerationResponse.Failed
    | MediaGenerationResponse.Generating
    | MediaGenerationResponse.Pending;

  export interface Completed extends _MediaGenerationCompletedResponse.Raw {
    status: 'completed';
  }
  export interface Failed extends _MediaGenerationFailedResponse.Raw {
    status: 'failed';
  }
  export interface Generating extends _MediaGenerationInProgressResponse.Raw {
    status: 'generating';
  }
  export interface Pending extends _MediaGenerationInProgressResponse.Raw {
    status: 'pending';
  }
}
