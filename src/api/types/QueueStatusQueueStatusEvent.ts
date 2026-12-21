import * as core from '../../core';
import {
  QueueStatusQueueStatusEventStatus,
  queueStatusQueueStatusEventStatus,
} from './QueueStatusQueueStatusEventStatus';

/**
 * Data for concurrency wait-queue status events.
 */
export interface QueueStatusQueueStatusEvent {
  status: QueueStatusQueueStatusEventStatus;
}
/**
 * zurg schema for the QueueStatusQueueStatusEvent model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const queueStatusQueueStatusEvent: core.serialization.Schema<
  any,
  QueueStatusQueueStatusEvent
> = core.serialization.object({
  status: core.serialization.lazy(() => queueStatusQueueStatusEventStatus),
});
export const queueStatusQueueStatusEventResponse = queueStatusQueueStatusEvent;
export const queueStatusQueueStatusEventRequest = queueStatusQueueStatusEvent;
