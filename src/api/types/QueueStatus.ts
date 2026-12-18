import * as core from '../../core';
import {
  QueueStatusQueueStatusEvent,
  queueStatusQueueStatusEvent,
} from './QueueStatusQueueStatusEvent';
import { QueueStatusType, queueStatusType } from './QueueStatusType';

/**
 * Status of a caller held in the concurrency wait queue. Sent once when the wait
starts (`waiting`) and once when it ends: `admitted` when the caller is connected
to the agent, or `timed_out` right before the connection is closed with code 4300.
Hold audio arrives as regular `audio` events while the caller waits.
 */
export interface QueueStatus {
  /** Data for concurrency wait-queue status events. */
  queueStatusEvent: QueueStatusQueueStatusEvent;
  type?: QueueStatusType;
}
/**
 * zurg schema for the QueueStatus model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const queueStatus: core.serialization.Schema<any, QueueStatus> = core.serialization.object({
  queueStatusEvent: core.serialization.property(
    'queue_status_event',
    core.serialization.lazy(() => queueStatusQueueStatusEvent),
  ),
  type: core.serialization.lazy(() => queueStatusType).optional(),
});
export const queueStatusResponse = queueStatus;
export const queueStatusRequest = queueStatus;
