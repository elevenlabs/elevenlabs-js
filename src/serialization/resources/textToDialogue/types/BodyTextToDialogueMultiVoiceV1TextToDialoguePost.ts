import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyTextToDialogueMultiVoiceV1TextToDialoguePostRequest,
  bodyTextToDialogueMultiVoiceV1TextToDialoguePostResponse,
} from '../../../../api/resources/textToDialogue/types/BodyTextToDialogueMultiVoiceV1TextToDialoguePost';
import type { DialogueInput } from '../../../types/DialogueInput';
import type { EffectsSpecInput } from '../../../types/EffectsSpecInput';
import type { PronunciationDictionaryVersionLocator } from '../../../types/PronunciationDictionaryVersionLocator';
import type { ToDialogueSettingsResponseModel } from '../../../types/ToDialogueSettingsResponseModel';
import type { BodyTextToDialogueMultiVoiceV1TextToDialoguePostApplyTextNormalization } from './BodyTextToDialogueMultiVoiceV1TextToDialoguePostApplyTextNormalization';

export const BodyTextToDialogueMultiVoiceV1TextToDialoguePost: core.serialization.Schema<
  BodyTextToDialogueMultiVoiceV1TextToDialoguePost.Raw,
  ElevenLabs.textToDialogue.BodyTextToDialogueMultiVoiceV1TextToDialoguePost
> =
  bodyTextToDialogueMultiVoiceV1TextToDialoguePostResponse as unknown as core.serialization.Schema<
    BodyTextToDialogueMultiVoiceV1TextToDialoguePost.Raw,
    ElevenLabs.textToDialogue.BodyTextToDialogueMultiVoiceV1TextToDialoguePost
  >;

export declare namespace BodyTextToDialogueMultiVoiceV1TextToDialoguePost {
  export interface Raw {
    inputs: DialogueInput.Raw[];
    model_id?: string | null;
    language_code?: string | null;
    settings?: ToDialogueSettingsResponseModel.Raw | null;
    previous_text?: string | null;
    future_text?: string | null;
    pronunciation_dictionary_locators?: PronunciationDictionaryVersionLocator.Raw[] | null;
    seed?: number | null;
    apply_text_normalization?: BodyTextToDialogueMultiVoiceV1TextToDialoguePostApplyTextNormalization.Raw | null;
    use_pvc_as_ivc?: boolean | null;
    previous_request_ids?: string[] | null;
    next_request_ids?: string[] | null;
    audio_effects?: EffectsSpecInput.Raw | null;
  }
}
