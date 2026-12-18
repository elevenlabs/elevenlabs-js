import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingInputAudioChunkRequest,
  dubbingInputAudioChunkResponse,
} from '../../api/types/DubbingInputAudioChunk';
import type { DubbingInputAudioChunkMessageType } from './DubbingInputAudioChunkMessageType';

export const DubbingInputAudioChunk: core.serialization.Schema<
  DubbingInputAudioChunk.Raw,
  ElevenLabs.DubbingInputAudioChunk
> = dubbingInputAudioChunkResponse as unknown as core.serialization.Schema<
  DubbingInputAudioChunk.Raw,
  ElevenLabs.DubbingInputAudioChunk
>;

export declare namespace DubbingInputAudioChunk {
  export interface Raw {
    message_type: DubbingInputAudioChunkMessageType.Raw;
    audio_base_64: string;
  }
}
