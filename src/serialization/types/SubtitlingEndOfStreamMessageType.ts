import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { subtitlingEndOfStreamMessageType } from '../../api/types/SubtitlingEndOfStreamMessageType';

export const SubtitlingEndOfStreamMessageType: core.serialization.Schema<
  SubtitlingEndOfStreamMessageType.Raw,
  ElevenLabs.SubtitlingEndOfStreamMessageType
> = subtitlingEndOfStreamMessageType;

export declare namespace SubtitlingEndOfStreamMessageType {
  export type Raw = 'end_of_stream';
}
