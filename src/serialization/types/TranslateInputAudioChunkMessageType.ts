import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { translateInputAudioChunkMessageType } from '../../api/types/TranslateInputAudioChunkMessageType';

export const TranslateInputAudioChunkMessageType: core.serialization.Schema<
  TranslateInputAudioChunkMessageType.Raw,
  ElevenLabs.TranslateInputAudioChunkMessageType
> = translateInputAudioChunkMessageType;

export declare namespace TranslateInputAudioChunkMessageType {
  export type Raw = 'input_audio_chunk';
}
