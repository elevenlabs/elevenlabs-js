import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { translateAudioOutputErrorMessageType } from '../../api/types/TranslateAudioOutputErrorMessageType';

export const TranslateAudioOutputErrorMessageType: core.serialization.Schema<
  TranslateAudioOutputErrorMessageType.Raw,
  ElevenLabs.TranslateAudioOutputErrorMessageType
> = translateAudioOutputErrorMessageType;

export declare namespace TranslateAudioOutputErrorMessageType {
  export type Raw = 'audio_output_error';
}
