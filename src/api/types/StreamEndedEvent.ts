import * as core from '../../core';
import { StreamEndedData, streamEndedData } from './StreamEndedData';

export interface StreamEndedEvent {
  streamEndedEvent: StreamEndedData;
}
/**
 * zurg schema for the StreamEndedEvent model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const streamEndedEvent: core.serialization.Schema<any, StreamEndedEvent> =
  core.serialization.object({
    streamEndedEvent: core.serialization.property(
      'stream_ended_event',
      core.serialization.lazy(() => streamEndedData),
    ),
  });
export const streamEndedEventResponse = streamEndedEvent;
export const streamEndedEventRequest = streamEndedEvent;
