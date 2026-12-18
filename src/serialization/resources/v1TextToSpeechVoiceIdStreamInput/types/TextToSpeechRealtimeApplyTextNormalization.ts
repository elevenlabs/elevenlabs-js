import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { textToSpeechRealtimeApplyTextNormalization } from '../../../../api/resources/v1TextToSpeechVoiceIdStreamInput/types/TextToSpeechRealtimeApplyTextNormalization';

export const TextToSpeechRealtimeApplyTextNormalization: core.serialization.Schema<
  TextToSpeechRealtimeApplyTextNormalization.Raw,
  ElevenLabs.textToSpeech.TextToSpeechRealtimeApplyTextNormalization
> = textToSpeechRealtimeApplyTextNormalization;

export declare namespace TextToSpeechRealtimeApplyTextNormalization {
  export type Raw = 'auto' | 'on' | 'off';
}
