import * as core from '../../../../core';
import {
  DubbingInputAudioChunk as _DubbingInputAudioChunk,
  dubbingInputAudioChunk,
} from '../../../types/DubbingInputAudioChunk';
import {
  DubbingEndOfStream as _DubbingEndOfStream,
  dubbingEndOfStream,
} from '../../../types/DubbingEndOfStream';

export type SendDubbingStreamMessage =
  | SendDubbingStreamMessage.InputAudioChunk
  | SendDubbingStreamMessage.EndOfStream;

export namespace SendDubbingStreamMessage {
  export interface InputAudioChunk extends _DubbingInputAudioChunk {
    messageType: 'input_audio_chunk';
  }
  export interface EndOfStream extends _DubbingEndOfStream {
    messageType: 'end_of_stream';
  }
}

export const sendDubbingStreamMessage: core.serialization.Schema<any, SendDubbingStreamMessage> =
  core.serialization.union(core.serialization.discriminant('messageType', 'message_type'), {
    input_audio_chunk: core.serialization.lazyObject(
      () => dubbingInputAudioChunk as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    end_of_stream: core.serialization.lazyObject(
      () => dubbingEndOfStream as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  });
export const sendDubbingStreamMessageResponse = sendDubbingStreamMessage;
export const sendDubbingStreamMessageRequest = sendDubbingStreamMessage;
