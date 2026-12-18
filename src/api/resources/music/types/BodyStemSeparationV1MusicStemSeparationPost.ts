import * as core from '../../../../core';
import {
  SeparateStemsMusicRequestStemVariationId,
  separateStemsMusicRequestStemVariationId,
} from './SeparateStemsMusicRequestStemVariationId';
import { BodyStemSeparationV1MusicStemSeparationPost } from '../client/requests/BodyStemSeparationV1MusicStemSeparationPost';

export type { BodyStemSeparationV1MusicStemSeparationPost };
/**
 * zurg schema for the BodyStemSeparationV1MusicStemSeparationPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyStemSeparationV1MusicStemSeparationPost = core.serialization.object({
  file: core.serialization.unknown() as unknown as core.serialization.Schema<
    core.file.Uploadable,
    core.file.Uploadable
  >,
  stemVariationId: core.serialization.property(
    'stem_variation_id',
    core.serialization.lazy(() => separateStemsMusicRequestStemVariationId).optional(),
  ),
  signWithC2Pa: core.serialization.property(
    'sign_with_c2pa',
    core.serialization.boolean().optional(),
  ),
});
export const bodyStemSeparationV1MusicStemSeparationPostResponse =
  bodyStemSeparationV1MusicStemSeparationPost;
export const bodyStemSeparationV1MusicStemSeparationPostRequest =
  bodyStemSeparationV1MusicStemSeparationPost;
