import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentAnalysisItemsInputEvaluationCriteriaItem } from '../../api/types/AgentAnalysisItemsInputEvaluationCriteriaItem';
import type { AgentAnalysisItemsInputEvaluationCriteriaItem } from './AgentAnalysisItemsInputEvaluationCriteriaItem';

export const AgentAnalysisItemsInputEvaluationCriteria: core.serialization.Schema<
  AgentAnalysisItemsInputEvaluationCriteria.Raw,
  ElevenLabs.AgentAnalysisItemsInputEvaluationCriteria
> = core.serialization.list(
  core.serialization.lazy(() => agentAnalysisItemsInputEvaluationCriteriaItem),
);

export declare namespace AgentAnalysisItemsInputEvaluationCriteria {
  export type Raw = AgentAnalysisItemsInputEvaluationCriteriaItem.Raw[];
}
