import * as core from '../../core';
import {
  AgentAnalysisItemsOutputEvaluationCriteriaItem,
  agentAnalysisItemsOutputEvaluationCriteriaItem,
} from './AgentAnalysisItemsOutputEvaluationCriteriaItem';
import {
  AgentAnalysisItemsOutputDataCollectionItem,
  agentAnalysisItemsOutputDataCollectionItem,
} from './AgentAnalysisItemsOutputDataCollectionItem';

export interface AgentAnalysisItemsOutput {
  evaluationCriteria?: AgentAnalysisItemsOutputEvaluationCriteriaItem[];
  dataCollection?: AgentAnalysisItemsOutputDataCollectionItem[];
}
/**
 * zurg schema for the AgentAnalysisItemsOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentAnalysisItemsOutput: core.serialization.Schema<any, AgentAnalysisItemsOutput> =
  core.serialization.object({
    evaluationCriteria: core.serialization.property(
      'evaluation_criteria',
      core.serialization
        .list(core.serialization.lazy(() => agentAnalysisItemsOutputEvaluationCriteriaItem))
        .optional(),
    ),
    dataCollection: core.serialization.property(
      'data_collection',
      core.serialization
        .list(core.serialization.lazy(() => agentAnalysisItemsOutputDataCollectionItem))
        .optional(),
    ),
  });
export const agentAnalysisItemsOutputResponse = agentAnalysisItemsOutput;
export const agentAnalysisItemsOutputRequest = agentAnalysisItemsOutput;
