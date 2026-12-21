import * as core from '../../core';
import {
  AgentAnalysisItemsInputEvaluationCriteriaItem,
  agentAnalysisItemsInputEvaluationCriteriaItem,
} from './AgentAnalysisItemsInputEvaluationCriteriaItem';
import {
  AgentAnalysisItemsInputDataCollectionItem,
  agentAnalysisItemsInputDataCollectionItem,
} from './AgentAnalysisItemsInputDataCollectionItem';

export interface AgentAnalysisItemsInput {
  evaluationCriteria?: AgentAnalysisItemsInputEvaluationCriteriaItem[];
  dataCollection?: AgentAnalysisItemsInputDataCollectionItem[];
}
/**
 * zurg schema for the AgentAnalysisItemsInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentAnalysisItemsInput: core.serialization.Schema<any, AgentAnalysisItemsInput> =
  core.serialization.object({
    evaluationCriteria: core.serialization.property(
      'evaluation_criteria',
      core.serialization
        .list(core.serialization.lazy(() => agentAnalysisItemsInputEvaluationCriteriaItem))
        .optional(),
    ),
    dataCollection: core.serialization.property(
      'data_collection',
      core.serialization
        .list(core.serialization.lazy(() => agentAnalysisItemsInputDataCollectionItem))
        .optional(),
    ),
  });
export const agentAnalysisItemsInputResponse = agentAnalysisItemsInput;
export const agentAnalysisItemsInputRequest = agentAnalysisItemsInput;
