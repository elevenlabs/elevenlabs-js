import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  pendingExternalAudiosMetadataModelRequest,
  pendingExternalAudiosMetadataModelResponse,
} from '../../api/types/PendingExternalAudiosMetadataModel';

export const PendingExternalAudiosMetadataModel: core.serialization.Schema<
  PendingExternalAudiosMetadataModel.Raw,
  ElevenLabs.PendingExternalAudiosMetadataModel
> = pendingExternalAudiosMetadataModelResponse;

export declare namespace PendingExternalAudiosMetadataModel {
  export interface Raw {
    target_global_offset_ms: number | null;
    external_audio_ids: string[];
  }
}
