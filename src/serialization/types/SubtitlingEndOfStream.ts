import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  subtitlingEndOfStreamRequest,
  subtitlingEndOfStreamResponse,
} from '../../api/types/SubtitlingEndOfStream';
import type { SubtitlingEndOfStreamMessageType } from './SubtitlingEndOfStreamMessageType';

export const SubtitlingEndOfStream: core.serialization.Schema<
  SubtitlingEndOfStream.Raw,
  ElevenLabs.SubtitlingEndOfStream
> = subtitlingEndOfStreamResponse as unknown as core.serialization.Schema<
  SubtitlingEndOfStream.Raw,
  ElevenLabs.SubtitlingEndOfStream
>;

export declare namespace SubtitlingEndOfStream {
  export interface Raw {
    message_type: SubtitlingEndOfStreamMessageType.Raw;
  }
}
