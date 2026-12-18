import * as core from '../../core';
import { DateModel, dateModel } from './DateModel';

export interface WorkspaceNow {
  /** Represents a calendar date as individual numeric components. */
  today: DateModel;
  /** Current hour (0-23) */
  hour: number;
  /** Current minute (0-59) */
  minute: number;
  /** Unix timestamp in milliseconds when this was generated */
  fetchedAtMs: number;
}
/**
 * zurg schema for the WorkspaceNow model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workspaceNow: core.serialization.Schema<any, WorkspaceNow> = core.serialization.object(
  {
    today: core.serialization.lazy(() => dateModel),
    hour: core.serialization.number(),
    minute: core.serialization.number(),
    fetchedAtMs: core.serialization.property('fetched_at_ms', core.serialization.number()),
  },
);
export const workspaceNowResponse = workspaceNow;
export const workspaceNowRequest = workspaceNow;
