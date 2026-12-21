import * as core from '../../core';

/**
 * Signed, time-limited download URLs for a lipsync job's outputs.
 */
export interface LipsyncOutputs {
  /** Signed URL for the lipsynced video, in MP4. The link is valid for at least one hour after it is issued; re-read the job for a fresh one. */
  syncedVideo?: string;
}
/**
 * zurg schema for the LipsyncOutputs model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const lipsyncOutputs: core.serialization.Schema<any, LipsyncOutputs> =
  core.serialization.object({
    syncedVideo: core.serialization.property(
      'synced_video',
      core.serialization.string().optional(),
    ),
  });
export const lipsyncOutputsResponse = lipsyncOutputs;
export const lipsyncOutputsRequest = lipsyncOutputs;
