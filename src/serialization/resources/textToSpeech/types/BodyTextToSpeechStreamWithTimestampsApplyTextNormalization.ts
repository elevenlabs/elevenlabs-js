import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { bodyTextToSpeechStreamWithTimestampsApplyTextNormalization } from '../../../../api/resources/textToSpeech/types/BodyTextToSpeechStreamWithTimestampsApplyTextNormalization';

export const BodyTextToSpeechStreamWithTimestampsApplyTextNormalization: core.serialization.Schema<
  BodyTextToSpeechStreamWithTimestampsApplyTextNormalization.Raw,
  ElevenLabs.textToSpeech.BodyTextToSpeechStreamWithTimestampsApplyTextNormalization
> = bodyTextToSpeechStreamWithTimestampsApplyTextNormalization;

export declare namespace BodyTextToSpeechStreamWithTimestampsApplyTextNormalization {
  export type Raw = 'auto' | 'on' | 'off';
}
