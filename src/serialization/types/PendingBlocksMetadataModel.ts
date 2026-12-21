import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  pendingBlocksMetadataModelRequest,
  pendingBlocksMetadataModelResponse,
} from '../../api/types/PendingBlocksMetadataModel';

export const PendingBlocksMetadataModel: core.serialization.Schema<
  PendingBlocksMetadataModel.Raw,
  ElevenLabs.PendingBlocksMetadataModel
> = pendingBlocksMetadataModelResponse;

export declare namespace PendingBlocksMetadataModel {
  export interface Raw {
    target_global_offset_ms: number | null;
    block_ids: string[];
  }
}
