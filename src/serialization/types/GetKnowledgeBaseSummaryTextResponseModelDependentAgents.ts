import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getKnowledgeBaseSummaryTextResponseModelDependentAgentsItem } from '../../api/types/GetKnowledgeBaseSummaryTextResponseModelDependentAgentsItem';
import type { GetKnowledgeBaseSummaryTextResponseModelDependentAgentsItem } from './GetKnowledgeBaseSummaryTextResponseModelDependentAgentsItem';

export const GetKnowledgeBaseSummaryTextResponseModelDependentAgents: core.serialization.Schema<
  GetKnowledgeBaseSummaryTextResponseModelDependentAgents.Raw,
  ElevenLabs.GetKnowledgeBaseSummaryTextResponseModelDependentAgents
> = core.serialization.list(
  core.serialization.lazy(() => getKnowledgeBaseSummaryTextResponseModelDependentAgentsItem),
);

export declare namespace GetKnowledgeBaseSummaryTextResponseModelDependentAgents {
  export type Raw = GetKnowledgeBaseSummaryTextResponseModelDependentAgentsItem.Raw[];
}
