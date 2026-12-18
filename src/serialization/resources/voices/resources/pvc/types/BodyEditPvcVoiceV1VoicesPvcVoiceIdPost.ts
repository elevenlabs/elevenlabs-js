import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyEditPvcVoiceV1VoicesPvcVoiceIdPostRequest,
  bodyEditPvcVoiceV1VoicesPvcVoiceIdPostResponse,
} from '../../../../../../api/resources/voices/resources/pvc/types/BodyEditPvcVoiceV1VoicesPvcVoiceIdPost';

export const BodyEditPvcVoiceV1VoicesPvcVoiceIdPost: core.serialization.Schema<
  BodyEditPvcVoiceV1VoicesPvcVoiceIdPost.Raw,
  ElevenLabs.voices.pvc.BodyEditPvcVoiceV1VoicesPvcVoiceIdPost
> = bodyEditPvcVoiceV1VoicesPvcVoiceIdPostResponse;

export declare namespace BodyEditPvcVoiceV1VoicesPvcVoiceIdPost {
  export interface Raw {
    name?: string | null;
    language?: string | null;
    description?: string | null;
    labels?: Record<string, string> | null;
  }
}
