import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentAnalysisItemsInputRequest,
  agentAnalysisItemsInputResponse,
} from '../../api/types/AgentAnalysisItemsInput';
import type { AgentAnalysisItemsInputDataCollectionItem } from './AgentAnalysisItemsInputDataCollectionItem';
import type { AgentAnalysisItemsInputEvaluationCriteriaItem } from './AgentAnalysisItemsInputEvaluationCriteriaItem';

export const AgentAnalysisItemsInput: core.serialization.Schema<
  AgentAnalysisItemsInput.Raw,
  ElevenLabs.AgentAnalysisItemsInput
> = agentAnalysisItemsInputResponse;

export declare namespace AgentAnalysisItemsInput {
  export interface Raw {
    evaluation_criteria?: AgentAnalysisItemsInputEvaluationCriteriaItem.Raw[] | null;
    data_collection?: AgentAnalysisItemsInputDataCollectionItem.Raw[] | null;
  }
}
