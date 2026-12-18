import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyTextToSpeechFullRequest,
  bodyTextToSpeechFullResponse,
} from '../../../../api/resources/textToSpeech/types/BodyTextToSpeechFull';
import type { EffectsSpecInput } from '../../../types/EffectsSpecInput';
import type { PronunciationDictionaryVersionLocator } from '../../../types/PronunciationDictionaryVersionLocator';
import type { VoiceSettings } from '../../../types/VoiceSettings';
import type { BodyTextToSpeechFullApplyTextNormalization } from './BodyTextToSpeechFullApplyTextNormalization';

export const BodyTextToSpeechFull: core.serialization.Schema<
  BodyTextToSpeechFull.Raw,
  ElevenLabs.textToSpeech.BodyTextToSpeechFull
> = bodyTextToSpeechFullResponse as unknown as core.serialization.Schema<
  BodyTextToSpeechFull.Raw,
  ElevenLabs.textToSpeech.BodyTextToSpeechFull
>;

export declare namespace BodyTextToSpeechFull {
  export interface Raw {
    text: string;
    model_id?: string | null;
    language_code?: string | null;
    voice_settings?: VoiceSettings.Raw | null;
    pronunciation_dictionary_locators?: PronunciationDictionaryVersionLocator.Raw[] | null;
    seed?: number | null;
    previous_text?: string | null;
    next_text?: string | null;
    previous_request_ids?: string[] | null;
    next_request_ids?: string[] | null;
    use_pvc_as_ivc?: boolean | null;
    apply_text_normalization?: BodyTextToSpeechFullApplyTextNormalization.Raw | null;
    apply_language_text_normalization?: boolean | null;
    audio_effects?: EffectsSpecInput.Raw | null;
  }
}
