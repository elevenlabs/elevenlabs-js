import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createAgentMergeProposalResponseModelRequest,
  createAgentMergeProposalResponseModelResponse,
} from '../../api/types/CreateAgentMergeProposalResponseModel';

export const CreateAgentMergeProposalResponseModel: core.serialization.Schema<
  CreateAgentMergeProposalResponseModel.Raw,
  ElevenLabs.CreateAgentMergeProposalResponseModel
> = createAgentMergeProposalResponseModelResponse;

export declare namespace CreateAgentMergeProposalResponseModel {
  export interface Raw {
    created_merge_proposal_id: string;
  }
}
