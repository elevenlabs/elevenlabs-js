import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { translateQueueOverflowErrorMessageType } from '../../api/types/TranslateQueueOverflowErrorMessageType';

export const TranslateQueueOverflowErrorMessageType: core.serialization.Schema<
  TranslateQueueOverflowErrorMessageType.Raw,
  ElevenLabs.TranslateQueueOverflowErrorMessageType
> = translateQueueOverflowErrorMessageType;

export declare namespace TranslateQueueOverflowErrorMessageType {
  export type Raw = 'queue_overflow';
}
