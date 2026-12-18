import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatchRequest,
  bodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatchResponse,
} from '../../../../../../api/resources/voices/resources/collections/types/BodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatch';

export const BodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatch: core.serialization.Schema<
  BodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatch.Raw,
  ElevenLabs.voices.collections.BodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatch
> = bodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatchResponse;

export declare namespace BodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatch {
  export interface Raw {
    title?: string | null;
    icon?: string | null;
  }
}
