import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyTextToDialogueFullWithTimestampsRequest,
  bodyTextToDialogueFullWithTimestampsResponse,
} from '../../../../api/resources/textToDialogue/types/BodyTextToDialogueFullWithTimestamps';
import type { DialogueInput } from '../../../types/DialogueInput';
import type { EffectsSpecInput } from '../../../types/EffectsSpecInput';
import type { PronunciationDictionaryVersionLocator } from '../../../types/PronunciationDictionaryVersionLocator';
import type { ToDialogueSettingsResponseModel } from '../../../types/ToDialogueSettingsResponseModel';
import type { BodyTextToDialogueFullWithTimestampsApplyTextNormalization } from './BodyTextToDialogueFullWithTimestampsApplyTextNormalization';

export const BodyTextToDialogueFullWithTimestamps: core.serialization.Schema<
  BodyTextToDialogueFullWithTimestamps.Raw,
  ElevenLabs.textToDialogue.BodyTextToDialogueFullWithTimestamps
> = bodyTextToDialogueFullWithTimestampsResponse as unknown as core.serialization.Schema<
  BodyTextToDialogueFullWithTimestamps.Raw,
  ElevenLabs.textToDialogue.BodyTextToDialogueFullWithTimestamps
>;

export declare namespace BodyTextToDialogueFullWithTimestamps {
  export interface Raw {
    inputs: DialogueInput.Raw[];
    model_id?: string | null;
    language_code?: string | null;
    settings?: ToDialogueSettingsResponseModel.Raw | null;
    pronunciation_dictionary_locators?: PronunciationDictionaryVersionLocator.Raw[] | null;
    seed?: number | null;
    apply_text_normalization?: BodyTextToDialogueFullWithTimestampsApplyTextNormalization.Raw | null;
    use_pvc_as_ivc?: boolean | null;
    previous_request_ids?: string[] | null;
    next_request_ids?: string[] | null;
    previous_text?: string | null;
    future_text?: string | null;
    audio_effects?: EffectsSpecInput.Raw | null;
  }
}
