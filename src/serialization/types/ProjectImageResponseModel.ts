import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  projectImageResponseModelRequest,
  projectImageResponseModelResponse,
} from '../../api/types/ProjectImageResponseModel';
import type { CanvasPlacement } from './CanvasPlacement';
import type { ClipAnimation } from './ClipAnimation';
import type { ImageAnalysis } from './ImageAnalysis';
import type { PendingClipTask } from './PendingClipTask';
import type { ProjectImageResponseModelSource } from './ProjectImageResponseModelSource';

export const ProjectImageResponseModel: core.serialization.Schema<
  ProjectImageResponseModel.Raw,
  ElevenLabs.ProjectImageResponseModel
> = projectImageResponseModelResponse;

export declare namespace ProjectImageResponseModel {
  export interface Raw {
    image_id: string;
    filename: string;
    signed_url?: string | null;
    thumbnail_signed_url?: string | null;
    source?: ProjectImageResponseModelSource.Raw | null;
    file_size_bytes: number;
    width: number;
    height: number;
    track_id?: string | null;
    offset_ms: number;
    duration_ms: number;
    order: string;
    canvas_placement: CanvasPlacement.Raw;
    animation?: ClipAnimation.Raw | null;
    opacity?: number | null;
    created_at_ms: number;
    updated_at_ms: number;
    current_snapshot_id?: string | null;
    source_asset_id?: string | null;
    source_platform_asset_id?: string | null;
    error?: string | null;
    pending_task?: PendingClipTask.Raw | null;
    analysis?: ImageAnalysis.Raw | null;
  }
}
