import * as core from '../../../../core';
import { BodyGetSimilarLibraryVoicesV1SimilarVoicesPost } from '../client/requests/BodyGetSimilarLibraryVoicesV1SimilarVoicesPost';

export type { BodyGetSimilarLibraryVoicesV1SimilarVoicesPost };
/**
 * zurg schema for the BodyGetSimilarLibraryVoicesV1SimilarVoicesPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyGetSimilarLibraryVoicesV1SimilarVoicesPost = core.serialization.object({
  audioFile: core.serialization.property(
    'audio_file',
    (
      core.serialization.unknown() as unknown as core.serialization.Schema<
        core.file.Uploadable,
        core.file.Uploadable
      >
    ).optional(),
  ),
  similarityThreshold: core.serialization.property(
    'similarity_threshold',
    core.serialization.number().optional(),
  ),
  topK: core.serialization.property('top_k', core.serialization.number().optional()),
});
export const bodyGetSimilarLibraryVoicesV1SimilarVoicesPostResponse =
  bodyGetSimilarLibraryVoicesV1SimilarVoicesPost;
export const bodyGetSimilarLibraryVoicesV1SimilarVoicesPostRequest =
  bodyGetSimilarLibraryVoicesV1SimilarVoicesPost;
