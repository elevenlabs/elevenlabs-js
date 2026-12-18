import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostRequest,
  bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostResponse,
} from '../../../../api/resources/textToDialogue/types/BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPost';
import type { DialogueInput } from '../../../types/DialogueInput';
import type { EffectsSpecInput } from '../../../types/EffectsSpecInput';
import type { PronunciationDictionaryVersionLocator } from '../../../types/PronunciationDictionaryVersionLocator';
import type { ToDialogueSettingsResponseModel } from '../../../types/ToDialogueSettingsResponseModel';
import type { BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostApplyTextNormalization } from './BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostApplyTextNormalization';

export const BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPost: core.serialization.Schema<
  BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPost.Raw,
  ElevenLabs.textToDialogue.BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPost
> =
  bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostResponse as unknown as core.serialization.Schema<
    BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPost.Raw,
    ElevenLabs.textToDialogue.BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPost
  >;

export declare namespace BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPost {
  export interface Raw {
    inputs: DialogueInput.Raw[];
    model_id?: string | null;
    language_code?: string | null;
    settings?: ToDialogueSettingsResponseModel.Raw | null;
    previous_text?: string | null;
    future_text?: string | null;
    pronunciation_dictionary_locators?: PronunciationDictionaryVersionLocator.Raw[] | null;
    seed?: number | null;
    apply_text_normalization?: BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostApplyTextNormalization.Raw | null;
    use_pvc_as_ivc?: boolean | null;
    previous_request_ids?: string[] | null;
    next_request_ids?: string[] | null;
    audio_effects?: EffectsSpecInput.Raw | null;
  }
}
