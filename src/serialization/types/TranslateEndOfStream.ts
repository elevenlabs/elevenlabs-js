import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  translateEndOfStreamRequest,
  translateEndOfStreamResponse,
} from '../../api/types/TranslateEndOfStream';
import type { TranslateEndOfStreamMessageType } from './TranslateEndOfStreamMessageType';

export const TranslateEndOfStream: core.serialization.Schema<
  TranslateEndOfStream.Raw,
  ElevenLabs.TranslateEndOfStream
> = translateEndOfStreamResponse as unknown as core.serialization.Schema<
  TranslateEndOfStream.Raw,
  ElevenLabs.TranslateEndOfStream
>;

export declare namespace TranslateEndOfStream {
  export interface Raw {
    message_type: TranslateEndOfStreamMessageType.Raw;
  }
}
