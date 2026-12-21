import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { queueStatusType } from '../../api/types/QueueStatusType';

export const QueueStatusType: core.serialization.Schema<
  QueueStatusType.Raw,
  ElevenLabs.QueueStatusType
> = queueStatusType;

export declare namespace QueueStatusType {
  export type Raw = 'queue_status';
}
