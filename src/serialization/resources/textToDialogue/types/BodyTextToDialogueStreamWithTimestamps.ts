import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyTextToDialogueStreamWithTimestampsRequest,
  bodyTextToDialogueStreamWithTimestampsResponse,
} from '../../../../api/resources/textToDialogue/types/BodyTextToDialogueStreamWithTimestamps';
import type { DialogueInput } from '../../../types/DialogueInput';
import type { EffectsSpecInput } from '../../../types/EffectsSpecInput';
import type { PronunciationDictionaryVersionLocator } from '../../../types/PronunciationDictionaryVersionLocator';
import type { ToDialogueSettingsResponseModel } from '../../../types/ToDialogueSettingsResponseModel';
import type { BodyTextToDialogueStreamWithTimestampsApplyTextNormalization } from './BodyTextToDialogueStreamWithTimestampsApplyTextNormalization';

export const BodyTextToDialogueStreamWithTimestamps: core.serialization.Schema<
  BodyTextToDialogueStreamWithTimestamps.Raw,
  ElevenLabs.textToDialogue.BodyTextToDialogueStreamWithTimestamps
> = bodyTextToDialogueStreamWithTimestampsResponse as unknown as core.serialization.Schema<
  BodyTextToDialogueStreamWithTimestamps.Raw,
  ElevenLabs.textToDialogue.BodyTextToDialogueStreamWithTimestamps
>;

export declare namespace BodyTextToDialogueStreamWithTimestamps {
  export interface Raw {
    inputs: DialogueInput.Raw[];
    model_id?: string | null;
    language_code?: string | null;
    settings?: ToDialogueSettingsResponseModel.Raw | null;
    pronunciation_dictionary_locators?: PronunciationDictionaryVersionLocator.Raw[] | null;
    seed?: number | null;
    apply_text_normalization?: BodyTextToDialogueStreamWithTimestampsApplyTextNormalization.Raw | null;
    use_pvc_as_ivc?: boolean | null;
    previous_request_ids?: string[] | null;
    next_request_ids?: string[] | null;
    previous_text?: string | null;
    future_text?: string | null;
    audio_effects?: EffectsSpecInput.Raw | null;
  }
}
