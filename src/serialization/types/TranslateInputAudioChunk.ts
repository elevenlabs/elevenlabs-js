import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  translateInputAudioChunkRequest,
  translateInputAudioChunkResponse,
} from '../../api/types/TranslateInputAudioChunk';
import type { TranslateInputAudioChunkMessageType } from './TranslateInputAudioChunkMessageType';

export const TranslateInputAudioChunk: core.serialization.Schema<
  TranslateInputAudioChunk.Raw,
  ElevenLabs.TranslateInputAudioChunk
> = translateInputAudioChunkResponse as unknown as core.serialization.Schema<
  TranslateInputAudioChunk.Raw,
  ElevenLabs.TranslateInputAudioChunk
>;

export declare namespace TranslateInputAudioChunk {
  export interface Raw {
    message_type: TranslateInputAudioChunkMessageType.Raw;
    audio_base_64: string;
  }
}
