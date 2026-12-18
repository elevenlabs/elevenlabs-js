import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { bodyTextToSpeechStreamApplyTextNormalization } from '../../../../api/resources/textToSpeech/types/BodyTextToSpeechStreamApplyTextNormalization';

export const BodyTextToSpeechStreamApplyTextNormalization: core.serialization.Schema<
  BodyTextToSpeechStreamApplyTextNormalization.Raw,
  ElevenLabs.textToSpeech.BodyTextToSpeechStreamApplyTextNormalization
> = bodyTextToSpeechStreamApplyTextNormalization;

export declare namespace BodyTextToSpeechStreamApplyTextNormalization {
  export type Raw = 'auto' | 'on' | 'off';
}
