import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { queueStatusRequest, queueStatusResponse } from '../../api/types/QueueStatus';
import type { QueueStatusQueueStatusEvent } from './QueueStatusQueueStatusEvent';
import type { QueueStatusType } from './QueueStatusType';

export const QueueStatus: core.serialization.Schema<QueueStatus.Raw, ElevenLabs.QueueStatus> =
  queueStatusResponse;

export declare namespace QueueStatus {
  export interface Raw {
    queue_status_event: QueueStatusQueueStatusEvent.Raw;
    type?: QueueStatusType.Raw | null;
  }
}
