import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyStemSeparationV1MusicStemSeparationPostRequest,
  bodyStemSeparationV1MusicStemSeparationPostResponse,
} from '../../../../api/resources/music/types/BodyStemSeparationV1MusicStemSeparationPost';
import type { SeparateStemsMusicRequestStemVariationId } from './SeparateStemsMusicRequestStemVariationId';

export const BodyStemSeparationV1MusicStemSeparationPost: core.serialization.Schema<
  BodyStemSeparationV1MusicStemSeparationPost.Raw,
  ElevenLabs.music.BodyStemSeparationV1MusicStemSeparationPost
> = bodyStemSeparationV1MusicStemSeparationPostResponse as unknown as core.serialization.Schema<
  BodyStemSeparationV1MusicStemSeparationPost.Raw,
  ElevenLabs.music.BodyStemSeparationV1MusicStemSeparationPost
>;

export declare namespace BodyStemSeparationV1MusicStemSeparationPost {
  export interface Raw {
    file: core.file.Uploadable;
    stem_variation_id?: SeparateStemsMusicRequestStemVariationId.Raw | null;
    sign_with_c2pa?: boolean | null;
  }
}
