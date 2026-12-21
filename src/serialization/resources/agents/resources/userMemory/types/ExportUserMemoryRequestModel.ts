import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  exportUserMemoryRequestModelRequest,
  exportUserMemoryRequestModelResponse,
} from '../../../../../../api/resources/agents/resources/userMemory/types/ExportUserMemoryRequestModel';

export const ExportUserMemoryRequestModel: core.serialization.Schema<
  ExportUserMemoryRequestModel.Raw,
  ElevenLabs.agents.userMemory.ExportUserMemoryRequestModel
> = exportUserMemoryRequestModelResponse;

export declare namespace ExportUserMemoryRequestModel {
  export interface Raw {
    user_id: string;
  }
}
