import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { textToSpeechMultiContextRealtimeApplyTextNormalization } from '../../../../api/resources/v1TextToSpeechVoiceIdMultiStreamInput/types/TextToSpeechMultiContextRealtimeApplyTextNormalization';

export const TextToSpeechMultiContextRealtimeApplyTextNormalization: core.serialization.Schema<
  TextToSpeechMultiContextRealtimeApplyTextNormalization.Raw,
  ElevenLabs.textToSpeechMultiContext.TextToSpeechMultiContextRealtimeApplyTextNormalization
> = textToSpeechMultiContextRealtimeApplyTextNormalization;

export declare namespace TextToSpeechMultiContextRealtimeApplyTextNormalization {
  export type Raw = 'auto' | 'on' | 'off';
}
