import * as core from '../../core';

export interface AudioIsolationHistoryItemResponseModel {
  id: string;
  title?: string;
  createdAtUnix: number;
  format: string;
  durationSeconds?: number;
  downloadUrl?: string;
  iconUrl?: string;
  sourceVideoUrl?: string;
  supportsVideo: boolean;
  processing: boolean;
  videoProcessingFailed: boolean;
  previewB64?: string;
}
/**
 * zurg schema for the AudioIsolationHistoryItemResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const audioIsolationHistoryItemResponseModel: core.serialization.Schema<
  any,
  AudioIsolationHistoryItemResponseModel
> = core.serialization.object({
  id: core.serialization.string(),
  title: core.serialization.string().optional(),
  createdAtUnix: core.serialization.property('created_at_unix', core.serialization.number()),
  format: core.serialization.string(),
  durationSeconds: core.serialization.property(
    'duration_seconds',
    core.serialization.number().optional(),
  ),
  downloadUrl: core.serialization.property('download_url', core.serialization.string().optional()),
  iconUrl: core.serialization.property('icon_url', core.serialization.string().optional()),
  sourceVideoUrl: core.serialization.property(
    'source_video_url',
    core.serialization.string().optional(),
  ),
  supportsVideo: core.serialization.property('supports_video', core.serialization.boolean()),
  processing: core.serialization.boolean(),
  videoProcessingFailed: core.serialization.property(
    'video_processing_failed',
    core.serialization.boolean(),
  ),
  previewB64: core.serialization.property('preview_b64', core.serialization.string().optional()),
});
export const audioIsolationHistoryItemResponseModelResponse =
  audioIsolationHistoryItemResponseModel;
export const audioIsolationHistoryItemResponseModelRequest = audioIsolationHistoryItemResponseModel;
