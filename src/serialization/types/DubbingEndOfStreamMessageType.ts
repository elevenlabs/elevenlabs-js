import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dubbingEndOfStreamMessageType } from '../../api/types/DubbingEndOfStreamMessageType';

export const DubbingEndOfStreamMessageType: core.serialization.Schema<
  DubbingEndOfStreamMessageType.Raw,
  ElevenLabs.DubbingEndOfStreamMessageType
> = dubbingEndOfStreamMessageType;

export declare namespace DubbingEndOfStreamMessageType {
  export type Raw = 'end_of_stream';
}
