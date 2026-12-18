import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  subtitlingInputAudioChunkRequest,
  subtitlingInputAudioChunkResponse,
} from '../../api/types/SubtitlingInputAudioChunk';
import type { SubtitlingInputAudioChunkMessageType } from './SubtitlingInputAudioChunkMessageType';

export const SubtitlingInputAudioChunk: core.serialization.Schema<
  SubtitlingInputAudioChunk.Raw,
  ElevenLabs.SubtitlingInputAudioChunk
> = subtitlingInputAudioChunkResponse as unknown as core.serialization.Schema<
  SubtitlingInputAudioChunk.Raw,
  ElevenLabs.SubtitlingInputAudioChunk
>;

export declare namespace SubtitlingInputAudioChunk {
  export interface Raw {
    message_type: SubtitlingInputAudioChunkMessageType.Raw;
    audio_base_64: string;
  }
}
