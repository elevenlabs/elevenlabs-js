import * as core from '../../core';
import {
  MediaGenerationInProgressResponseStatus,
  mediaGenerationInProgressResponseStatus,
} from './MediaGenerationInProgressResponseStatus';

/**
 * A media generation that has not finished yet.
 */
export interface MediaGenerationInProgressResponse {
  /** The unique identifier of the generation. */
  id: string;
  /** The lifecycle status of the generation. It ends at `completed` or `failed`. */
  status: MediaGenerationInProgressResponseStatus;
}
/**
 * zurg schema for the MediaGenerationInProgressResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mediaGenerationInProgressResponse: core.serialization.Schema<
  any,
  MediaGenerationInProgressResponse
> = core.serialization.object({
  id: core.serialization.string(),
}) as unknown as core.serialization.Schema<any, MediaGenerationInProgressResponse>;
export const mediaGenerationInProgressResponseResponse = mediaGenerationInProgressResponse;
export const mediaGenerationInProgressResponseRequest = mediaGenerationInProgressResponse;
