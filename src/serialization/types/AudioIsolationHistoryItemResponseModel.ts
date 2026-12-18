import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  audioIsolationHistoryItemResponseModelRequest,
  audioIsolationHistoryItemResponseModelResponse,
} from '../../api/types/AudioIsolationHistoryItemResponseModel';

export const AudioIsolationHistoryItemResponseModel: core.serialization.Schema<
  AudioIsolationHistoryItemResponseModel.Raw,
  ElevenLabs.AudioIsolationHistoryItemResponseModel
> = audioIsolationHistoryItemResponseModelResponse;

export declare namespace AudioIsolationHistoryItemResponseModel {
  export interface Raw {
    id: string;
    title: string | null;
    created_at_unix: number;
    format: string;
    duration_seconds: number | null;
    download_url: string | null;
    icon_url: string | null;
    source_video_url: string | null;
    supports_video: boolean;
    processing: boolean;
    video_processing_failed: boolean;
    preview_b64: string | null;
  }
}
