import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentAnalysisItemsOutputRequest,
  agentAnalysisItemsOutputResponse,
} from '../../api/types/AgentAnalysisItemsOutput';
import type { AgentAnalysisItemsOutputDataCollectionItem } from './AgentAnalysisItemsOutputDataCollectionItem';
import type { AgentAnalysisItemsOutputEvaluationCriteriaItem } from './AgentAnalysisItemsOutputEvaluationCriteriaItem';

export const AgentAnalysisItemsOutput: core.serialization.Schema<
  AgentAnalysisItemsOutput.Raw,
  ElevenLabs.AgentAnalysisItemsOutput
> = agentAnalysisItemsOutputResponse;

export declare namespace AgentAnalysisItemsOutput {
  export interface Raw {
    evaluation_criteria?: AgentAnalysisItemsOutputEvaluationCriteriaItem.Raw[] | null;
    data_collection?: AgentAnalysisItemsOutputDataCollectionItem.Raw[] | null;
  }
}
