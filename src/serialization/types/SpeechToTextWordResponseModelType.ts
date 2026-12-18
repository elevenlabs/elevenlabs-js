import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { speechToTextWordResponseModelType } from '../../api/types/SpeechToTextWordResponseModelType';

export const SpeechToTextWordResponseModelType: core.serialization.Schema<
  SpeechToTextWordResponseModelType.Raw,
  ElevenLabs.SpeechToTextWordResponseModelType
> = speechToTextWordResponseModelType;

export declare namespace SpeechToTextWordResponseModelType {
  export type Raw = 'word' | 'spacing' | 'audio_event';
}
