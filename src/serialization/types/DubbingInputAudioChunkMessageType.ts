import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dubbingInputAudioChunkMessageType } from '../../api/types/DubbingInputAudioChunkMessageType';

export const DubbingInputAudioChunkMessageType: core.serialization.Schema<
  DubbingInputAudioChunkMessageType.Raw,
  ElevenLabs.DubbingInputAudioChunkMessageType
> = dubbingInputAudioChunkMessageType;

export declare namespace DubbingInputAudioChunkMessageType {
  export type Raw = 'input_audio_chunk';
}
