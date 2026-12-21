import * as core from '../../core';
import {
  MediaGenerationCompletedResponse as _MediaGenerationCompletedResponse,
  mediaGenerationCompletedResponse,
} from './MediaGenerationCompletedResponse';
import {
  MediaGenerationFailedResponse as _MediaGenerationFailedResponse,
  mediaGenerationFailedResponse,
} from './MediaGenerationFailedResponse';
import {
  MediaGenerationInProgressResponse as _MediaGenerationInProgressResponse,
  mediaGenerationInProgressResponse,
} from './MediaGenerationInProgressResponse';

export type MediaGenerationResponse =
  | MediaGenerationResponse.Completed
  | MediaGenerationResponse.Failed
  | MediaGenerationResponse.Generating
  | MediaGenerationResponse.Pending;

export namespace MediaGenerationResponse {
  export interface Completed extends _MediaGenerationCompletedResponse {
    status: 'completed';
  }
  export interface Failed extends _MediaGenerationFailedResponse {
    status: 'failed';
  }
  export interface Generating extends _MediaGenerationInProgressResponse {
    status: 'generating';
  }
  export interface Pending extends _MediaGenerationInProgressResponse {
    status: 'pending';
  }
}

export const mediaGenerationResponse: core.serialization.Schema<any, MediaGenerationResponse> =
  core.serialization.union(core.serialization.discriminant('status', 'status'), {
    completed: core.serialization.lazyObject(
      () =>
        mediaGenerationCompletedResponse as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    failed: core.serialization.lazyObject(
      () => mediaGenerationFailedResponse as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    generating: core.serialization.lazyObject(
      () =>
        mediaGenerationInProgressResponse as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    pending: core.serialization.lazyObject(
      () =>
        mediaGenerationInProgressResponse as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  });
export const mediaGenerationResponseResponse = mediaGenerationResponse;
export const mediaGenerationResponseRequest = mediaGenerationResponse;
