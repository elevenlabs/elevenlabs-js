import * as core from '../../core';
import {
  InterruptionInterruptionEvent,
  interruptionInterruptionEvent,
} from './InterruptionInterruptionEvent';
import { InterruptionType, interruptionType } from './InterruptionType';

export interface Interruption {
  interruptionEvent: InterruptionInterruptionEvent;
  type?: InterruptionType;
}
/**
 * zurg schema for the Interruption model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const interruption: core.serialization.Schema<any, Interruption> = core.serialization.object(
  {
    interruptionEvent: core.serialization.property(
      'interruption_event',
      core.serialization.lazy(() => interruptionInterruptionEvent),
    ),
    type: core.serialization.lazy(() => interruptionType).optional(),
  },
);
export const interruptionResponse = interruption;
export const interruptionRequest = interruption;
