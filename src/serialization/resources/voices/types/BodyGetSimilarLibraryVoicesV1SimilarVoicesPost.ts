import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyGetSimilarLibraryVoicesV1SimilarVoicesPostRequest,
  bodyGetSimilarLibraryVoicesV1SimilarVoicesPostResponse,
} from '../../../../api/resources/voices/types/BodyGetSimilarLibraryVoicesV1SimilarVoicesPost';

export const BodyGetSimilarLibraryVoicesV1SimilarVoicesPost: core.serialization.Schema<
  BodyGetSimilarLibraryVoicesV1SimilarVoicesPost.Raw,
  ElevenLabs.voices.BodyGetSimilarLibraryVoicesV1SimilarVoicesPost
> = bodyGetSimilarLibraryVoicesV1SimilarVoicesPostResponse as unknown as core.serialization.Schema<
  BodyGetSimilarLibraryVoicesV1SimilarVoicesPost.Raw,
  ElevenLabs.voices.BodyGetSimilarLibraryVoicesV1SimilarVoicesPost
>;

export declare namespace BodyGetSimilarLibraryVoicesV1SimilarVoicesPost {
  export interface Raw {
    audio_file?: core.file.Uploadable | null;
    similarity_threshold?: number | null;
    top_k?: number | null;
  }
}
