import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { queueStatusQueueStatusEventStatus } from '../../api/types/QueueStatusQueueStatusEventStatus';

export const QueueStatusQueueStatusEventStatus: core.serialization.Schema<
  QueueStatusQueueStatusEventStatus.Raw,
  ElevenLabs.QueueStatusQueueStatusEventStatus
> = queueStatusQueueStatusEventStatus;

export declare namespace QueueStatusQueueStatusEventStatus {
  export type Raw = 'waiting' | 'admitted' | 'timed_out';
}
