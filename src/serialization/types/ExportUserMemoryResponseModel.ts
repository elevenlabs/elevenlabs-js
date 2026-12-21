import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  exportUserMemoryResponseModelRequest,
  exportUserMemoryResponseModelResponse,
} from '../../api/types/ExportUserMemoryResponseModel';
import type { RenderedUserMemoryEntity } from './RenderedUserMemoryEntity';

export const ExportUserMemoryResponseModel: core.serialization.Schema<
  ExportUserMemoryResponseModel.Raw,
  ElevenLabs.ExportUserMemoryResponseModel
> = exportUserMemoryResponseModelResponse;

export declare namespace ExportUserMemoryResponseModel {
  export interface Raw {
    agent_id: string;
    user_id: string;
    exported_at_unix_secs: number;
    entities: RenderedUserMemoryEntity.Raw[];
  }
}
