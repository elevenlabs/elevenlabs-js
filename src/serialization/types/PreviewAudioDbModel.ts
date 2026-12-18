import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  previewAudioDbModelRequest,
  previewAudioDbModelResponse,
} from '../../api/types/PreviewAudioDbModel';

export const PreviewAudioDbModel: core.serialization.Schema<
  PreviewAudioDbModel.Raw,
  ElevenLabs.PreviewAudioDbModel
> = previewAudioDbModelResponse;

export declare namespace PreviewAudioDbModel {
  export interface Raw {
    voice_id?: string | null;
    text?: string | null;
    audio_url: string;
    hls_manifest_url?: string | null;
    dash_manifest_url?: string | null;
    is_auto_generated?: boolean | null;
    generated_at_unix?: number | null;
  }
}
