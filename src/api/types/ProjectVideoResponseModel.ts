import * as core from '../../core';
import {
  ProjectVideoThumbnailSheetResponseModel,
  projectVideoThumbnailSheetResponseModel,
} from './ProjectVideoThumbnailSheetResponseModel';
import {
  PendingBlocksMetadataModel,
  pendingBlocksMetadataModel,
} from './PendingBlocksMetadataModel';
import {
  PendingExternalAudiosMetadataModel,
  pendingExternalAudiosMetadataModel,
} from './PendingExternalAudiosMetadataModel';
import { PendingClipTask, pendingClipTask } from './PendingClipTask';
import { GenerationSourceContext, generationSourceContext } from './GenerationSourceContext';
import { VideoAnalysis, videoAnalysis } from './VideoAnalysis';
import { AssetTranscription, assetTranscription } from './AssetTranscription';
import { CanvasPlacement, canvasPlacement } from './CanvasPlacement';
import { ClipAnimation, clipAnimation } from './ClipAnimation';

export interface ProjectVideoResponseModel {
  videoId: string;
  filename: string;
  signedUrl?: string;
  signedPreviewUrl?: string;
  offsetMs: number;
  durationMs: number;
  volumeGainDb: number;
  muted: boolean;
  fadeInMs?: number;
  fadeOutMs?: number;
  width: number;
  height: number;
  codec: string;
  order: string;
  createdAtMs: number;
  updatedAtMs: number;
  error?: string;
  thumbnailIntervalSeconds: number;
  thumbnailSize: number[];
  thumbnailSheets: ProjectVideoThumbnailSheetResponseModel[];
  startTimeMs: number;
  endTimeMs?: number;
  assetPreviewSignedUrl?: string;
  sourceVideoId?: string;
  sourceAssetId?: string;
  sourcePlatformAssetId?: string;
  pendingBlocksMetadata?: PendingBlocksMetadataModel;
  pendingExternalAudiosMetadata?: PendingExternalAudiosMetadataModel;
  speechImported?: boolean;
  pendingTask?: PendingClipTask;
  audioTrackReady?: boolean;
  exportFormatReady?: boolean;
  currentSnapshotId?: string;
  sourceContext?: GenerationSourceContext;
  analysis?: VideoAnalysis;
  transcription?: AssetTranscription;
  /** Defines asset positioning and transformation on canvas. */
  canvasPlacement?: CanvasPlacement;
  animation?: ClipAnimation;
  playbackSpeed?: number;
  opacity?: number;
  trackId?: string;
  previewJobProgress?: number;
  importSpeechProgress?: number;
}
/**
 * zurg schema for the ProjectVideoResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const projectVideoResponseModel: core.serialization.Schema<any, ProjectVideoResponseModel> =
  core.serialization.object({
    videoId: core.serialization.property('video_id', core.serialization.string()),
    filename: core.serialization.string(),
    signedUrl: core.serialization.property('signed_url', core.serialization.string().optional()),
    signedPreviewUrl: core.serialization.property(
      'signed_preview_url',
      core.serialization.string().optional(),
    ),
    offsetMs: core.serialization.property('offset_ms', core.serialization.number()),
    durationMs: core.serialization.property('duration_ms', core.serialization.number()),
    volumeGainDb: core.serialization.property('volume_gain_db', core.serialization.number()),
    muted: core.serialization.boolean(),
    fadeInMs: core.serialization.property('fade_in_ms', core.serialization.number().optional()),
    fadeOutMs: core.serialization.property('fade_out_ms', core.serialization.number().optional()),
    width: core.serialization.number(),
    height: core.serialization.number(),
    codec: core.serialization.string(),
    order: core.serialization.string(),
    createdAtMs: core.serialization.property('created_at_ms', core.serialization.number()),
    updatedAtMs: core.serialization.property('updated_at_ms', core.serialization.number()),
    error: core.serialization.string().optional(),
    thumbnailIntervalSeconds: core.serialization.property(
      'thumbnail_interval_seconds',
      core.serialization.number(),
    ),
    thumbnailSize: core.serialization.property(
      'thumbnail_size',
      core.serialization.list(core.serialization.number()),
    ),
    thumbnailSheets: core.serialization.property(
      'thumbnail_sheets',
      core.serialization.list(
        core.serialization.lazy(() => projectVideoThumbnailSheetResponseModel),
      ),
    ),
    startTimeMs: core.serialization.property('start_time_ms', core.serialization.number()),
    endTimeMs: core.serialization.property('end_time_ms', core.serialization.number().optional()),
    assetPreviewSignedUrl: core.serialization.property(
      'asset_preview_signed_url',
      core.serialization.string().optional(),
    ),
    sourceVideoId: core.serialization.property(
      'source_video_id',
      core.serialization.string().optional(),
    ),
    sourceAssetId: core.serialization.property(
      'source_asset_id',
      core.serialization.string().optional(),
    ),
    sourcePlatformAssetId: core.serialization.property(
      'source_platform_asset_id',
      core.serialization.string().optional(),
    ),
    pendingBlocksMetadata: core.serialization.property(
      'pending_blocks_metadata',
      core.serialization.lazy(() => pendingBlocksMetadataModel).optional(),
    ),
    pendingExternalAudiosMetadata: core.serialization.property(
      'pending_external_audios_metadata',
      core.serialization.lazy(() => pendingExternalAudiosMetadataModel).optional(),
    ),
    speechImported: core.serialization.property(
      'speech_imported',
      core.serialization.boolean().optional(),
    ),
    pendingTask: core.serialization.property(
      'pending_task',
      core.serialization.lazy(() => pendingClipTask).optional(),
    ),
    audioTrackReady: core.serialization.property(
      'audio_track_ready',
      core.serialization.boolean().optional(),
    ),
    exportFormatReady: core.serialization.property(
      'export_format_ready',
      core.serialization.boolean().optional(),
    ),
    currentSnapshotId: core.serialization.property(
      'current_snapshot_id',
      core.serialization.string().optional(),
    ),
    sourceContext: core.serialization.property(
      'source_context',
      core.serialization.lazy(() => generationSourceContext).optional(),
    ),
    analysis: core.serialization.lazy(() => videoAnalysis).optional(),
    transcription: core.serialization.lazy(() => assetTranscription).optional(),
    canvasPlacement: core.serialization.property(
      'canvas_placement',
      core.serialization.lazy(() => canvasPlacement).optional(),
    ),
    animation: core.serialization.lazy(() => clipAnimation).optional(),
    playbackSpeed: core.serialization.property(
      'playback_speed',
      core.serialization.number().optional(),
    ),
    opacity: core.serialization.number().optional(),
    trackId: core.serialization.property('track_id', core.serialization.string().optional()),
    previewJobProgress: core.serialization.property(
      'preview_job_progress',
      core.serialization.number().optional(),
    ),
    importSpeechProgress: core.serialization.property(
      'import_speech_progress',
      core.serialization.number().optional(),
    ),
  });
export const projectVideoResponseModelResponse = projectVideoResponseModel;
export const projectVideoResponseModelRequest = projectVideoResponseModel;
