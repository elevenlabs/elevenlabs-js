import * as core from '../../core';
import {
  PendingBlocksMetadataModel,
  pendingBlocksMetadataModel,
} from './PendingBlocksMetadataModel';
import {
  PendingExternalAudiosMetadataModel,
  pendingExternalAudiosMetadataModel,
} from './PendingExternalAudiosMetadataModel';
import { PendingClipTask, pendingClipTask } from './PendingClipTask';
import {
  ProjectExternalAudioResponseModelSourceContext,
  projectExternalAudioResponseModelSourceContext,
} from './ProjectExternalAudioResponseModelSourceContext';
import { AudioAnalysis, audioAnalysis } from './AudioAnalysis';
import { AssetTranscription, assetTranscription } from './AssetTranscription';

export interface ProjectExternalAudioResponseModel {
  externalAudioId: string;
  filename: string;
  signedUrl?: string;
  offsetMs: number;
  durationMs: number;
  startTimeMs: number;
  endTimeMs?: number;
  order: string;
  trackId: string;
  createdAtMs: number;
  updatedAtMs: number;
  volumeGainDb?: number;
  muted?: boolean;
  fadeInMs?: number;
  fadeOutMs?: number;
  sourceExternalAudioId?: string;
  sourceAssetId?: string;
  sourcePlatformAssetId?: string;
  pendingBlocksMetadata?: PendingBlocksMetadataModel;
  pendingExternalAudiosMetadata?: PendingExternalAudiosMetadataModel;
  speechImported?: boolean;
  pendingTask?: PendingClipTask;
  error?: string;
  currentSnapshotId?: string;
  sourceContext?: ProjectExternalAudioResponseModelSourceContext;
  analysis?: AudioAnalysis;
  transcription?: AssetTranscription;
  importSpeechProgress?: number;
}
/**
 * zurg schema for the ProjectExternalAudioResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const projectExternalAudioResponseModel: core.serialization.Schema<
  any,
  ProjectExternalAudioResponseModel
> = core.serialization.object({
  externalAudioId: core.serialization.property('external_audio_id', core.serialization.string()),
  filename: core.serialization.string(),
  signedUrl: core.serialization.property('signed_url', core.serialization.string().optional()),
  offsetMs: core.serialization.property('offset_ms', core.serialization.number()),
  durationMs: core.serialization.property('duration_ms', core.serialization.number()),
  startTimeMs: core.serialization.property('start_time_ms', core.serialization.number()),
  endTimeMs: core.serialization.property('end_time_ms', core.serialization.number().optional()),
  order: core.serialization.string(),
  trackId: core.serialization.property('track_id', core.serialization.string()),
  createdAtMs: core.serialization.property('created_at_ms', core.serialization.number()),
  updatedAtMs: core.serialization.property('updated_at_ms', core.serialization.number()),
  volumeGainDb: core.serialization.property(
    'volume_gain_db',
    core.serialization.number().optional(),
  ),
  muted: core.serialization.boolean().optional(),
  fadeInMs: core.serialization.property('fade_in_ms', core.serialization.number().optional()),
  fadeOutMs: core.serialization.property('fade_out_ms', core.serialization.number().optional()),
  sourceExternalAudioId: core.serialization.property(
    'source_external_audio_id',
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
  error: core.serialization.string().optional(),
  currentSnapshotId: core.serialization.property(
    'current_snapshot_id',
    core.serialization.string().optional(),
  ),
  sourceContext: core.serialization.property(
    'source_context',
    core.serialization.lazy(() => projectExternalAudioResponseModelSourceContext).optional(),
  ),
  analysis: core.serialization.lazy(() => audioAnalysis).optional(),
  transcription: core.serialization.lazy(() => assetTranscription).optional(),
  importSpeechProgress: core.serialization.property(
    'import_speech_progress',
    core.serialization.number().optional(),
  ),
});
export const projectExternalAudioResponseModelResponse = projectExternalAudioResponseModel;
export const projectExternalAudioResponseModelRequest = projectExternalAudioResponseModel;
