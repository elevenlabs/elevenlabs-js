import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { bodyTextToSpeechFullWithTimestampsApplyTextNormalization } from '../../../../api/resources/textToSpeech/types/BodyTextToSpeechFullWithTimestampsApplyTextNormalization';

export const BodyTextToSpeechFullWithTimestampsApplyTextNormalization: core.serialization.Schema<
  BodyTextToSpeechFullWithTimestampsApplyTextNormalization.Raw,
  ElevenLabs.textToSpeech.BodyTextToSpeechFullWithTimestampsApplyTextNormalization
> = bodyTextToSpeechFullWithTimestampsApplyTextNormalization;

export declare namespace BodyTextToSpeechFullWithTimestampsApplyTextNormalization {
  export type Raw = 'auto' | 'on' | 'off';
}
