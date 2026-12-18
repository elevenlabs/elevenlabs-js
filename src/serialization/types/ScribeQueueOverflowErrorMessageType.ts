import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { scribeQueueOverflowErrorMessageType } from '../../api/types/ScribeQueueOverflowErrorMessageType';

export const ScribeQueueOverflowErrorMessageType: core.serialization.Schema<
  ScribeQueueOverflowErrorMessageType.Raw,
  ElevenLabs.ScribeQueueOverflowErrorMessageType
> = scribeQueueOverflowErrorMessageType;

export declare namespace ScribeQueueOverflowErrorMessageType {
  export type Raw = 'queue_overflow';
}
