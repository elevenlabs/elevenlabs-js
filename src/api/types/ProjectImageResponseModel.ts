import * as core from '../../core';
import {
  ProjectImageResponseModelSource,
  projectImageResponseModelSource,
} from './ProjectImageResponseModelSource';
import { CanvasPlacement, canvasPlacement } from './CanvasPlacement';
import { ClipAnimation, clipAnimation } from './ClipAnimation';
import { PendingClipTask, pendingClipTask } from './PendingClipTask';
import { ImageAnalysis, imageAnalysis } from './ImageAnalysis';

export interface ProjectImageResponseModel {
  imageId: string;
  filename: string;
  signedUrl?: string;
  thumbnailSignedUrl?: string;
  source?: ProjectImageResponseModelSource;
  fileSizeBytes: number;
  width: number;
  height: number;
  trackId?: string;
  offsetMs: number;
  durationMs: number;
  order: string;
  /** Defines asset positioning and transformation on canvas. */
  canvasPlacement: CanvasPlacement;
  animation?: ClipAnimation;
  opacity?: number;
  createdAtMs: number;
  updatedAtMs: number;
  currentSnapshotId?: string;
  sourceAssetId?: string;
  sourcePlatformAssetId?: string;
  error?: string;
  pendingTask?: PendingClipTask;
  analysis?: ImageAnalysis;
}
/**
 * zurg schema for the ProjectImageResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const projectImageResponseModel: core.serialization.Schema<any, ProjectImageResponseModel> =
  core.serialization.object({
    imageId: core.serialization.property('image_id', core.serialization.string()),
    filename: core.serialization.string(),
    signedUrl: core.serialization.property('signed_url', core.serialization.string().optional()),
    thumbnailSignedUrl: core.serialization.property(
      'thumbnail_signed_url',
      core.serialization.string().optional(),
    ),
    source: core.serialization.lazy(() => projectImageResponseModelSource).optional(),
    fileSizeBytes: core.serialization.property('file_size_bytes', core.serialization.number()),
    width: core.serialization.number(),
    height: core.serialization.number(),
    trackId: core.serialization.property('track_id', core.serialization.string().optional()),
    offsetMs: core.serialization.property('offset_ms', core.serialization.number()),
    durationMs: core.serialization.property('duration_ms', core.serialization.number()),
    order: core.serialization.string(),
    canvasPlacement: core.serialization.property(
      'canvas_placement',
      core.serialization.lazy(() => canvasPlacement),
    ),
    animation: core.serialization.lazy(() => clipAnimation).optional(),
    opacity: core.serialization.number().optional(),
    createdAtMs: core.serialization.property('created_at_ms', core.serialization.number()),
    updatedAtMs: core.serialization.property('updated_at_ms', core.serialization.number()),
    currentSnapshotId: core.serialization.property(
      'current_snapshot_id',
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
    error: core.serialization.string().optional(),
    pendingTask: core.serialization.property(
      'pending_task',
      core.serialization.lazy(() => pendingClipTask).optional(),
    ),
    analysis: core.serialization.lazy(() => imageAnalysis).optional(),
  });
export const projectImageResponseModelResponse = projectImageResponseModel;
export const projectImageResponseModelRequest = projectImageResponseModel;
