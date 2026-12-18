import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { pendingClipTaskRequest, pendingClipTaskResponse } from '../../api/types/PendingClipTask';
import type { PendingClipTaskType } from './PendingClipTaskType';

export const PendingClipTask: core.serialization.Schema<
  PendingClipTask.Raw,
  ElevenLabs.PendingClipTask
> = pendingClipTaskResponse;

export declare namespace PendingClipTask {
  export interface Raw {
    type: PendingClipTaskType.Raw;
    progress?: number | null;
    started_at_ms?: number | null;
    updated_at_ms?: number | null;
    metadata?: Record<string, unknown> | null;
  }
}
