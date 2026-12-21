import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyAddVoiceV1VoicesAddPostRequest,
  bodyAddVoiceV1VoicesAddPostResponse,
} from '../../../../../../api/resources/voices/resources/ivc/types/BodyAddVoiceV1VoicesAddPost';
import type { AddVoiceRequestLabels } from './AddVoiceRequestLabels';

export const BodyAddVoiceV1VoicesAddPost: core.serialization.Schema<
  BodyAddVoiceV1VoicesAddPost.Raw,
  ElevenLabs.voices.ivc.BodyAddVoiceV1VoicesAddPost
> = bodyAddVoiceV1VoicesAddPostResponse;

export declare namespace BodyAddVoiceV1VoicesAddPost {
  export interface Raw {
    name: string;
    files: core.file.Uploadable[];
    remove_background_noise?: boolean | null;
    description?: string | null;
    labels?: AddVoiceRequestLabels.Raw | null;
  }
}
