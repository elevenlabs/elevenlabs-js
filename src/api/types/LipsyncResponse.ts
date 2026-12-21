import * as core from '../../core';
import { LipsyncResponseStatus, lipsyncResponseStatus } from './LipsyncResponseStatus';
import { LipsyncOutputs, lipsyncOutputs } from './LipsyncOutputs';
import { DubbingErrorResponse, dubbingErrorResponse } from './DubbingErrorResponse';

export interface LipsyncResponse {
  /** Unique identifier of the lipsync job. */
  lipsyncId: string;
  /** `preparing` while the media is fetched and prepared, `queued` while it waits for a lipsync worker, `processing` while it is lipsynced, `completed` once the lipsynced video is ready, `rejected` when the source can't be lipsynced (too long, no audio, unreadable), or `failed`. */
  status: LipsyncResponseStatus;
  /** Identifier of the lipsync model used for the job. */
  modelId: string;
  /** The `reference` passed at creation, echoed verbatim. */
  reference?: string;
  /** Duration of the source video, in seconds; `null` until the video has been processed. */
  durationS?: number;
  /** Signed output URLs; `null` unless `status` is `completed`. */
  outputs?: LipsyncOutputs;
  /** Why the job failed; `null` unless `status` is `failed` or `rejected`. */
  error?: DubbingErrorResponse;
  /** When the job was created. */
  createdAt: Date;
  /** When the job completed or failed; `null` while it is in progress. */
  completedAt?: Date;
  /** When the job and its output are scheduled for deletion; from then on the job can no longer be fetched. `null` while it is in progress. */
  expiresAt?: Date;
}
/**
 * zurg schema for the LipsyncResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const lipsyncResponse: core.serialization.Schema<any, LipsyncResponse> =
  core.serialization.object({
    lipsyncId: core.serialization.property('lipsync_id', core.serialization.string()),
    status: core.serialization.lazy(() => lipsyncResponseStatus),
    modelId: core.serialization.property('model_id', core.serialization.string()),
    reference: core.serialization.string().optional(),
    durationS: core.serialization.property('duration_s', core.serialization.number().optional()),
    outputs: core.serialization.lazy(() => lipsyncOutputs).optional(),
    error: core.serialization.lazy(() => dubbingErrorResponse).optional(),
    createdAt: core.serialization.property('created_at', core.serialization.date()),
    completedAt: core.serialization.property('completed_at', core.serialization.date().optional()),
    expiresAt: core.serialization.property('expires_at', core.serialization.date().optional()),
  });
export const lipsyncResponseResponse = lipsyncResponse;
export const lipsyncResponseRequest = lipsyncResponse;
