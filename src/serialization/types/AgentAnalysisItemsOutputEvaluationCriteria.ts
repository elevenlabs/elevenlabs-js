import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentAnalysisItemsOutputEvaluationCriteriaItem } from '../../api/types/AgentAnalysisItemsOutputEvaluationCriteriaItem';
import type { AgentAnalysisItemsOutputEvaluationCriteriaItem } from './AgentAnalysisItemsOutputEvaluationCriteriaItem';

export const AgentAnalysisItemsOutputEvaluationCriteria: core.serialization.Schema<
  AgentAnalysisItemsOutputEvaluationCriteria.Raw,
  ElevenLabs.AgentAnalysisItemsOutputEvaluationCriteria
> = core.serialization.list(
  core.serialization.lazy(() => agentAnalysisItemsOutputEvaluationCriteriaItem),
);

export declare namespace AgentAnalysisItemsOutputEvaluationCriteria {
  export type Raw = AgentAnalysisItemsOutputEvaluationCriteriaItem.Raw[];
}
