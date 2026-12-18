import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getKnowledgeBaseSummaryFileResponseModelDependentAgentsItem } from '../../api/types/GetKnowledgeBaseSummaryFileResponseModelDependentAgentsItem';
import type { GetKnowledgeBaseSummaryFileResponseModelDependentAgentsItem } from './GetKnowledgeBaseSummaryFileResponseModelDependentAgentsItem';

export const GetKnowledgeBaseSummaryFileResponseModelDependentAgents: core.serialization.Schema<
  GetKnowledgeBaseSummaryFileResponseModelDependentAgents.Raw,
  ElevenLabs.GetKnowledgeBaseSummaryFileResponseModelDependentAgents
> = core.serialization.list(
  core.serialization.lazy(() => getKnowledgeBaseSummaryFileResponseModelDependentAgentsItem),
);

export declare namespace GetKnowledgeBaseSummaryFileResponseModelDependentAgents {
  export type Raw = GetKnowledgeBaseSummaryFileResponseModelDependentAgentsItem.Raw[];
}
