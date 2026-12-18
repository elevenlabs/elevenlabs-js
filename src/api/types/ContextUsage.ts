import * as core from '../../core';
import {
  ContextUsageContextUsageEvent,
  contextUsageContextUsageEvent,
} from './ContextUsageContextUsageEvent';
import { ContextUsageType, contextUsageType } from './ContextUsageType';

export interface ContextUsage {
  contextUsageEvent: ContextUsageContextUsageEvent;
  type?: ContextUsageType;
}
/**
 * zurg schema for the ContextUsage model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const contextUsage: core.serialization.Schema<any, ContextUsage> = core.serialization.object(
  {
    contextUsageEvent: core.serialization.property(
      'context_usage_event',
      core.serialization.lazy(() => contextUsageContextUsageEvent),
    ),
    type: core.serialization.lazy(() => contextUsageType).optional(),
  },
);
export const contextUsageResponse = contextUsage;
export const contextUsageRequest = contextUsage;
