import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createAgentTestFolderResponseModelRequest,
  createAgentTestFolderResponseModelResponse,
} from '../../api/types/CreateAgentTestFolderResponseModel';

export const CreateAgentTestFolderResponseModel: core.serialization.Schema<
  CreateAgentTestFolderResponseModel.Raw,
  ElevenLabs.CreateAgentTestFolderResponseModel
> = createAgentTestFolderResponseModelResponse;

export declare namespace CreateAgentTestFolderResponseModel {
  export interface Raw {
    id: string;
    name: string;
  }
}
