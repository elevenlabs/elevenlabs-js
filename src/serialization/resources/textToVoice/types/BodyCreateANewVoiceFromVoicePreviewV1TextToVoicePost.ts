import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyCreateANewVoiceFromVoicePreviewV1TextToVoicePostRequest,
  bodyCreateANewVoiceFromVoicePreviewV1TextToVoicePostResponse,
} from '../../../../api/resources/textToVoice/types/BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePost';

export const BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePost: core.serialization.Schema<
  BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePost.Raw,
  ElevenLabs.textToVoice.BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePost
> = bodyCreateANewVoiceFromVoicePreviewV1TextToVoicePostResponse;

export declare namespace BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePost {
  export interface Raw {
    voice_name: string;
    voice_description: string;
    generated_voice_id: string;
    labels?: Record<string, string> | null;
    played_not_selected_voice_ids?: string[] | null;
  }
}
