import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { userAudioChunkRequest, userAudioChunkResponse } from '../../api/types/UserAudioChunk';

export const UserAudioChunk: core.serialization.Schema<
  UserAudioChunk.Raw,
  ElevenLabs.UserAudioChunk
> = userAudioChunkResponse;

export declare namespace UserAudioChunk {
  export interface Raw {
    user_audio_chunk: string;
  }
}
