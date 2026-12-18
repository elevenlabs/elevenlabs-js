import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dubbingQueueOverflowErrorMessageType } from '../../api/types/DubbingQueueOverflowErrorMessageType';

export const DubbingQueueOverflowErrorMessageType: core.serialization.Schema<
  DubbingQueueOverflowErrorMessageType.Raw,
  ElevenLabs.DubbingQueueOverflowErrorMessageType
> = dubbingQueueOverflowErrorMessageType;

export declare namespace DubbingQueueOverflowErrorMessageType {
  export type Raw = 'queue_overflow';
}
