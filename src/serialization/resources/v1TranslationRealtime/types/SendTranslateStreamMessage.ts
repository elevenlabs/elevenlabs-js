import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  sendTranslateStreamMessageRequest,
  sendTranslateStreamMessageResponse,
} from '../../../../api/resources/v1TranslationRealtime/types/SendTranslateStreamMessage';
import type { TranslateEndOfStream as _TranslateEndOfStream } from '../../../types/TranslateEndOfStream';
import type { TranslateInputAudioChunk as _TranslateInputAudioChunk } from '../../../types/TranslateInputAudioChunk';

export const SendTranslateStreamMessage: core.serialization.Schema<
  SendTranslateStreamMessage.Raw,
  ElevenLabs.translation.SendTranslateStreamMessage
> = sendTranslateStreamMessageResponse;

export declare namespace SendTranslateStreamMessage {
  export type Raw =
    | SendTranslateStreamMessage.InputAudioChunk
    | SendTranslateStreamMessage.EndOfStream;

  export interface InputAudioChunk extends _TranslateInputAudioChunk.Raw {
    message_type: 'input_audio_chunk';
  }
  export interface EndOfStream extends _TranslateEndOfStream.Raw {
    message_type: 'end_of_stream';
  }
}
