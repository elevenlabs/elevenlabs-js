import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  streamEndedEventRequest,
  streamEndedEventResponse,
} from '../../api/types/StreamEndedEvent';
import type { StreamEndedData } from './StreamEndedData';

export const StreamEndedEvent: core.serialization.Schema<
  StreamEndedEvent.Raw,
  ElevenLabs.StreamEndedEvent
> = streamEndedEventResponse;

export declare namespace StreamEndedEvent {
  export interface Raw {
    stream_ended_event: StreamEndedData.Raw;
  }
}
