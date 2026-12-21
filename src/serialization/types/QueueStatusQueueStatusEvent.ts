import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  queueStatusQueueStatusEventRequest,
  queueStatusQueueStatusEventResponse,
} from '../../api/types/QueueStatusQueueStatusEvent';
import type { QueueStatusQueueStatusEventStatus } from './QueueStatusQueueStatusEventStatus';

export const QueueStatusQueueStatusEvent: core.serialization.Schema<
  QueueStatusQueueStatusEvent.Raw,
  ElevenLabs.QueueStatusQueueStatusEvent
> = queueStatusQueueStatusEventResponse;

export declare namespace QueueStatusQueueStatusEvent {
  export interface Raw {
    status: QueueStatusQueueStatusEventStatus.Raw;
  }
}
