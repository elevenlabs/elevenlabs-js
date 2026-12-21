import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { subtitlingInputAudioChunkMessageType } from '../../api/types/SubtitlingInputAudioChunkMessageType';

export const SubtitlingInputAudioChunkMessageType: core.serialization.Schema<
  SubtitlingInputAudioChunkMessageType.Raw,
  ElevenLabs.SubtitlingInputAudioChunkMessageType
> = subtitlingInputAudioChunkMessageType;

export declare namespace SubtitlingInputAudioChunkMessageType {
  export type Raw = 'input_audio_chunk';
}
