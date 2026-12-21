import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { subtitlingQueueOverflowErrorMessageType } from '../../api/types/SubtitlingQueueOverflowErrorMessageType';

export const SubtitlingQueueOverflowErrorMessageType: core.serialization.Schema<
  SubtitlingQueueOverflowErrorMessageType.Raw,
  ElevenLabs.SubtitlingQueueOverflowErrorMessageType
> = subtitlingQueueOverflowErrorMessageType;

export declare namespace SubtitlingQueueOverflowErrorMessageType {
  export type Raw = 'queue_overflow';
}
