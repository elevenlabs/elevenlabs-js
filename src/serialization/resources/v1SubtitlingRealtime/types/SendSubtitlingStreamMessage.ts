import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  sendSubtitlingStreamMessageRequest,
  sendSubtitlingStreamMessageResponse,
} from '../../../../api/resources/v1SubtitlingRealtime/types/SendSubtitlingStreamMessage';
import type { SubtitlingEndOfStream as _SubtitlingEndOfStream } from '../../../types/SubtitlingEndOfStream';
import type { SubtitlingInputAudioChunk as _SubtitlingInputAudioChunk } from '../../../types/SubtitlingInputAudioChunk';

export const SendSubtitlingStreamMessage: core.serialization.Schema<
  SendSubtitlingStreamMessage.Raw,
  ElevenLabs.subtitling.SendSubtitlingStreamMessage
> = sendSubtitlingStreamMessageResponse;

export declare namespace SendSubtitlingStreamMessage {
  export type Raw =
    | SendSubtitlingStreamMessage.InputAudioChunk
    | SendSubtitlingStreamMessage.EndOfStream;

  export interface InputAudioChunk extends _SubtitlingInputAudioChunk.Raw {
    message_type: 'input_audio_chunk';
  }
  export interface EndOfStream extends _SubtitlingEndOfStream.Raw {
    message_type: 'end_of_stream';
  }
}
