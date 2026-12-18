import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPostRequest,
  bodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPostResponse,
} from '../../../../api/resources/voices/types/BodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPost';

export const BodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPost: core.serialization.Schema<
  BodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPost.Raw,
  ElevenLabs.voices.BodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPost
> = bodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPostResponse;

export declare namespace BodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPost {
  export interface Raw {
    new_name: string;
    bookmarked?: boolean | null;
  }
}
