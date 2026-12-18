import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { translateAudioMessageType } from '../../api/types/TranslateAudioMessageType';

export const TranslateAudioMessageType: core.serialization.Schema<
  TranslateAudioMessageType.Raw,
  ElevenLabs.TranslateAudioMessageType
> = translateAudioMessageType;

export declare namespace TranslateAudioMessageType {
  export type Raw = 'audio';
}
