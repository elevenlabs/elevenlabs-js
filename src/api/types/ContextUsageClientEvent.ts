import * as core from '../../core';
import {
  ContextUsageClientEventData,
  contextUsageClientEventData,
} from './ContextUsageClientEventData';

export interface ContextUsageClientEvent {
  contextUsageEvent: ContextUsageClientEventData;
}
/**
 * zurg schema for the ContextUsageClientEvent model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const contextUsageClientEvent: core.serialization.Schema<any, ContextUsageClientEvent> =
  core.serialization.object({
    contextUsageEvent: core.serialization.property(
      'context_usage_event',
      core.serialization.lazy(() => contextUsageClientEventData),
    ),
  });
export const contextUsageClientEventResponse = contextUsageClientEvent;
export const contextUsageClientEventRequest = contextUsageClientEvent;
