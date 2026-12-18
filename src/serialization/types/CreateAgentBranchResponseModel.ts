import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createAgentBranchResponseModelRequest,
  createAgentBranchResponseModelResponse,
} from '../../api/types/CreateAgentBranchResponseModel';

export const CreateAgentBranchResponseModel: core.serialization.Schema<
  CreateAgentBranchResponseModel.Raw,
  ElevenLabs.CreateAgentBranchResponseModel
> = createAgentBranchResponseModelResponse;

export declare namespace CreateAgentBranchResponseModel {
  export interface Raw {
    created_branch_id: string;
    created_version_id: string;
  }
}
