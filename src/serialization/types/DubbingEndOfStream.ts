import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingEndOfStreamRequest,
  dubbingEndOfStreamResponse,
} from '../../api/types/DubbingEndOfStream';
import type { DubbingEndOfStreamMessageType } from './DubbingEndOfStreamMessageType';

export const DubbingEndOfStream: core.serialization.Schema<
  DubbingEndOfStream.Raw,
  ElevenLabs.DubbingEndOfStream
> = dubbingEndOfStreamResponse as unknown as core.serialization.Schema<
  DubbingEndOfStream.Raw,
  ElevenLabs.DubbingEndOfStream
>;

export declare namespace DubbingEndOfStream {
  export interface Raw {
    message_type: DubbingEndOfStreamMessageType.Raw;
  }
}
