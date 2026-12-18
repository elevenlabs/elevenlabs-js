import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  projectVideoResponseModelRequest,
  projectVideoResponseModelResponse,
} from '../../api/types/ProjectVideoResponseModel';
import type { AssetTranscription } from './AssetTranscription';
import type { CanvasPlacement } from './CanvasPlacement';
import type { ClipAnimation } from './ClipAnimation';
import type { GenerationSourceContext } from './GenerationSourceContext';
import type { PendingBlocksMetadataModel } from './PendingBlocksMetadataModel';
import type { PendingClipTask } from './PendingClipTask';
import type { PendingExternalAudiosMetadataModel } from './PendingExternalAudiosMetadataModel';
import type { ProjectVideoThumbnailSheetResponseModel } from './ProjectVideoThumbnailSheetResponseModel';
import type { VideoAnalysis } from './VideoAnalysis';

export const ProjectVideoResponseModel: core.serialization.Schema<
  ProjectVideoResponseModel.Raw,
  ElevenLabs.ProjectVideoResponseModel
> = projectVideoResponseModelResponse;

export declare namespace ProjectVideoResponseModel {
  export interface Raw {
    video_id: string;
    filename: string;
    signed_url: string | null;
    signed_preview_url: string | null;
    offset_ms: number;
    duration_ms: number;
    volume_gain_db: number;
    muted: boolean;
    fade_in_ms?: number | null;
    fade_out_ms?: number | null;
    width: number;
    height: number;
    codec: string;
    order: string;
    created_at_ms: number;
    updated_at_ms: number;
    error?: string | null;
    thumbnail_interval_seconds: number;
    thumbnail_size: number[];
    thumbnail_sheets: ProjectVideoThumbnailSheetResponseModel.Raw[];
    start_time_ms: number;
    end_time_ms: number | null;
    asset_preview_signed_url?: string | null;
    source_video_id?: string | null;
    source_asset_id?: string | null;
    source_platform_asset_id?: string | null;
    pending_blocks_metadata?: PendingBlocksMetadataModel.Raw | null;
    pending_external_audios_metadata?: PendingExternalAudiosMetadataModel.Raw | null;
    speech_imported?: boolean | null;
    pending_task?: PendingClipTask.Raw | null;
    audio_track_ready?: boolean | null;
    export_format_ready?: boolean | null;
    current_snapshot_id?: string | null;
    source_context?: GenerationSourceContext.Raw | null;
    analysis?: VideoAnalysis.Raw | null;
    transcription?: AssetTranscription.Raw | null;
    canvas_placement?: CanvasPlacement.Raw | null;
    animation?: ClipAnimation.Raw | null;
    playback_speed?: number | null;
    opacity?: number | null;
    track_id?: string | null;
    preview_job_progress?: number | null;
    import_speech_progress?: number | null;
  }
}
