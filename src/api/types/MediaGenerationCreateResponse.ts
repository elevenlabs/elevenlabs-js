import * as core from '../../core';
import {
  MediaGenerationCreateResponseStatus,
  mediaGenerationCreateResponseStatus,
} from './MediaGenerationCreateResponseStatus';

/**
 * A newly queued media generation; fetch the GET endpoint for the output.
 */
export interface MediaGenerationCreateResponse {
  /** The unique identifier of the generation. Pass it to the corresponding GET endpoint to retrieve the output. */
  id: string;
  /** A newly created generation is always `pending`. */
  status: MediaGenerationCreateResponseStatus;
}
/**
 * zurg schema for the MediaGenerationCreateResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mediaGenerationCreateResponse: core.serialization.Schema<
  any,
  MediaGenerationCreateResponse
> = core.serialization.object({
  id: core.serialization.string(),
  status: core.serialization.lazy(() => mediaGenerationCreateResponseStatus),
});
export const mediaGenerationCreateResponseResponse = mediaGenerationCreateResponse;
export const mediaGenerationCreateResponseRequest = mediaGenerationCreateResponse;
