import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyEditVoiceV1VoicesVoiceIdEditPostRequest,
  bodyEditVoiceV1VoicesVoiceIdEditPostResponse,
} from '../../../../api/resources/voices/types/BodyEditVoiceV1VoicesVoiceIdEditPost';
import type { EditVoiceRequestLabels } from './EditVoiceRequestLabels';

export const BodyEditVoiceV1VoicesVoiceIdEditPost: core.serialization.Schema<
  BodyEditVoiceV1VoicesVoiceIdEditPost.Raw,
  ElevenLabs.voices.BodyEditVoiceV1VoicesVoiceIdEditPost
> = bodyEditVoiceV1VoicesVoiceIdEditPostResponse;

export declare namespace BodyEditVoiceV1VoicesVoiceIdEditPost {
  export interface Raw {
    name: string;
    files?: core.file.Uploadable[] | null;
    remove_background_noise?: boolean | null;
    description?: string | null;
    labels?: EditVoiceRequestLabels.Raw | null;
    moderate_metadata?: boolean | null;
  }
}
