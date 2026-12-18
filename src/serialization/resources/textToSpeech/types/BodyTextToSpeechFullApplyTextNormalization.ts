import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { bodyTextToSpeechFullApplyTextNormalization } from '../../../../api/resources/textToSpeech/types/BodyTextToSpeechFullApplyTextNormalization';

export const BodyTextToSpeechFullApplyTextNormalization: core.serialization.Schema<
  BodyTextToSpeechFullApplyTextNormalization.Raw,
  ElevenLabs.textToSpeech.BodyTextToSpeechFullApplyTextNormalization
> = bodyTextToSpeechFullApplyTextNormalization;

export declare namespace BodyTextToSpeechFullApplyTextNormalization {
  export type Raw = 'auto' | 'on' | 'off';
}
