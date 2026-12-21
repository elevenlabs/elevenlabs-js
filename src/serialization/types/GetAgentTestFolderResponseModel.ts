import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getAgentTestFolderResponseModelRequest,
  getAgentTestFolderResponseModelResponse,
} from '../../api/types/GetAgentTestFolderResponseModel';
import type { AgentTestFolderPathSegmentResponseModel } from './AgentTestFolderPathSegmentResponseModel';

export const GetAgentTestFolderResponseModel: core.serialization.Schema<
  GetAgentTestFolderResponseModel.Raw,
  ElevenLabs.GetAgentTestFolderResponseModel
> = getAgentTestFolderResponseModelResponse;

export declare namespace GetAgentTestFolderResponseModel {
  export interface Raw {
    id: string;
    name: string;
    folder_path?: AgentTestFolderPathSegmentResponseModel.Raw[] | null;
    children_count?: number | null;
  }
}
