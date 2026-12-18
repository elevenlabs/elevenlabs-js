import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyCreateVoiceCollectionV1VoicesCollectionsPostRequest,
  bodyCreateVoiceCollectionV1VoicesCollectionsPostResponse,
} from '../../../../../../api/resources/voices/resources/collections/types/BodyCreateVoiceCollectionV1VoicesCollectionsPost';

export const BodyCreateVoiceCollectionV1VoicesCollectionsPost: core.serialization.Schema<
  BodyCreateVoiceCollectionV1VoicesCollectionsPost.Raw,
  ElevenLabs.voices.collections.BodyCreateVoiceCollectionV1VoicesCollectionsPost
> = bodyCreateVoiceCollectionV1VoicesCollectionsPostResponse;

export declare namespace BodyCreateVoiceCollectionV1VoicesCollectionsPost {
  export interface Raw {
    title: string;
    icon: string;
  }
}
