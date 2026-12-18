import * as core from '../../core';

export interface InterruptionInterruptionEvent {
  eventId: number;
}
/**
 * zurg schema for the InterruptionInterruptionEvent model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const interruptionInterruptionEvent: core.serialization.Schema<
  any,
  InterruptionInterruptionEvent
> = core.serialization.object({
  eventId: core.serialization.property('event_id', core.serialization.number()),
});
export const interruptionInterruptionEventResponse = interruptionInterruptionEvent;
export const interruptionInterruptionEventRequest = interruptionInterruptionEvent;
