import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  sendDubbingStreamMessageRequest,
  sendDubbingStreamMessageResponse,
} from '../../../../api/resources/v1DubbingLive/types/SendDubbingStreamMessage';
import type { DubbingEndOfStream as _DubbingEndOfStream } from '../../../types/DubbingEndOfStream';
import type { DubbingInputAudioChunk as _DubbingInputAudioChunk } from '../../../types/DubbingInputAudioChunk';

export const SendDubbingStreamMessage: core.serialization.Schema<
  SendDubbingStreamMessage.Raw,
  ElevenLabs.dubbing.SendDubbingStreamMessage
> = sendDubbingStreamMessageResponse;

export declare namespace SendDubbingStreamMessage {
  export type Raw = SendDubbingStreamMessage.InputAudioChunk | SendDubbingStreamMessage.EndOfStream;

  export interface InputAudioChunk extends _DubbingInputAudioChunk.Raw {
    message_type: 'input_audio_chunk';
  }
  export interface EndOfStream extends _DubbingEndOfStream.Raw {
    message_type: 'end_of_stream';
  }
}
