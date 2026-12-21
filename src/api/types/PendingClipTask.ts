import * as core from '../../core';
import { PendingClipTaskType, pendingClipTaskType } from './PendingClipTaskType';

export interface PendingClipTask {
  type: PendingClipTaskType;
  progress?: number;
  startedAtMs?: number;
  updatedAtMs?: number;
  metadata?: Record<string, unknown>;
}
/**
 * zurg schema for the PendingClipTask model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const pendingClipTask: core.serialization.Schema<any, PendingClipTask> =
  core.serialization.object({
    type: core.serialization.lazy(() => pendingClipTaskType),
    progress: core.serialization.number().optional(),
    startedAtMs: core.serialization.property(
      'started_at_ms',
      core.serialization.number().optional(),
    ),
    updatedAtMs: core.serialization.property(
      'updated_at_ms',
      core.serialization.number().optional(),
    ),
    metadata: core.serialization
      .record(core.serialization.string(), core.serialization.unknown())
      .optional(),
  });
export const pendingClipTaskResponse = pendingClipTask;
export const pendingClipTaskRequest = pendingClipTask;
