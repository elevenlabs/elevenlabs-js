import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentTestFolderPathSegmentResponseModelRequest,
  agentTestFolderPathSegmentResponseModelResponse,
} from '../../api/types/AgentTestFolderPathSegmentResponseModel';

export const AgentTestFolderPathSegmentResponseModel: core.serialization.Schema<
  AgentTestFolderPathSegmentResponseModel.Raw,
  ElevenLabs.AgentTestFolderPathSegmentResponseModel
> = agentTestFolderPathSegmentResponseModelResponse;

export declare namespace AgentTestFolderPathSegmentResponseModel {
  export interface Raw {
    id: string;
    name?: string | null;
  }
}
