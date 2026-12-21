import * as core from '../../../../core';
import {
  TranslateInputAudioChunk as _TranslateInputAudioChunk,
  translateInputAudioChunk,
} from '../../../types/TranslateInputAudioChunk';
import {
  TranslateEndOfStream as _TranslateEndOfStream,
  translateEndOfStream,
} from '../../../types/TranslateEndOfStream';

export type SendTranslateStreamMessage =
  | SendTranslateStreamMessage.InputAudioChunk
  | SendTranslateStreamMessage.EndOfStream;

export namespace SendTranslateStreamMessage {
  export interface InputAudioChunk extends _TranslateInputAudioChunk {
    messageType: 'input_audio_chunk';
  }
  export interface EndOfStream extends _TranslateEndOfStream {
    messageType: 'end_of_stream';
  }
}

export const sendTranslateStreamMessage: core.serialization.Schema<
  any,
  SendTranslateStreamMessage
> = core.serialization.union(core.serialization.discriminant('messageType', 'message_type'), {
  input_audio_chunk: core.serialization.lazyObject(
    () => translateInputAudioChunk as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  end_of_stream: core.serialization.lazyObject(
    () => translateEndOfStream as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const sendTranslateStreamMessageResponse = sendTranslateStreamMessage;
export const sendTranslateStreamMessageRequest = sendTranslateStreamMessage;
