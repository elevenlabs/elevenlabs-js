import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  interruptionInterruptionEventRequest,
  interruptionInterruptionEventResponse,
} from '../../api/types/InterruptionInterruptionEvent';

export const InterruptionInterruptionEvent: core.serialization.Schema<
  InterruptionInterruptionEvent.Raw,
  ElevenLabs.InterruptionInterruptionEvent
> = interruptionInterruptionEventResponse;

export declare namespace InterruptionInterruptionEvent {
  export interface Raw {
    event_id: number;
  }
}
