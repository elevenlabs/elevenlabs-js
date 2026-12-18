import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { inputAudioChunkRequest, inputAudioChunkResponse } from '../../api/types/InputAudioChunk';

export const InputAudioChunk: core.serialization.Schema<
  InputAudioChunk.Raw,
  ElevenLabs.InputAudioChunk
> = inputAudioChunkResponse;

export declare namespace InputAudioChunk {
  export interface Raw {
    message_type?: string | null;
    audio_base_64: string;
    commit?: boolean | null;
    previous_text?: string | null;
    keyterm_library?: string[] | null;
  }
}
