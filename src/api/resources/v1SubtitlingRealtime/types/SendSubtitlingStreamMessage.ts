import * as core from '../../../../core';
import {
  SubtitlingInputAudioChunk as _SubtitlingInputAudioChunk,
  subtitlingInputAudioChunk,
} from '../../../types/SubtitlingInputAudioChunk';
import {
  SubtitlingEndOfStream as _SubtitlingEndOfStream,
  subtitlingEndOfStream,
} from '../../../types/SubtitlingEndOfStream';

export type SendSubtitlingStreamMessage =
  | SendSubtitlingStreamMessage.InputAudioChunk
  | SendSubtitlingStreamMessage.EndOfStream;

export namespace SendSubtitlingStreamMessage {
  export interface InputAudioChunk extends _SubtitlingInputAudioChunk {
    messageType: 'input_audio_chunk';
  }
  export interface EndOfStream extends _SubtitlingEndOfStream {
    messageType: 'end_of_stream';
  }
}

export const sendSubtitlingStreamMessage: core.serialization.Schema<
  any,
  SendSubtitlingStreamMessage
> = core.serialization.union(core.serialization.discriminant('messageType', 'message_type'), {
  input_audio_chunk: core.serialization.lazyObject(
    () => subtitlingInputAudioChunk as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  end_of_stream: core.serialization.lazyObject(
    () => subtitlingEndOfStream as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const sendSubtitlingStreamMessageResponse = sendSubtitlingStreamMessage;
export const sendSubtitlingStreamMessageRequest = sendSubtitlingStreamMessage;
