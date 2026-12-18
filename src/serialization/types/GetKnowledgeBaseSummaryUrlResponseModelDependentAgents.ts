import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getKnowledgeBaseSummaryUrlResponseModelDependentAgentsItem } from '../../api/types/GetKnowledgeBaseSummaryUrlResponseModelDependentAgentsItem';
import type { GetKnowledgeBaseSummaryUrlResponseModelDependentAgentsItem } from './GetKnowledgeBaseSummaryUrlResponseModelDependentAgentsItem';

export const GetKnowledgeBaseSummaryUrlResponseModelDependentAgents: core.serialization.Schema<
  GetKnowledgeBaseSummaryUrlResponseModelDependentAgents.Raw,
  ElevenLabs.GetKnowledgeBaseSummaryUrlResponseModelDependentAgents
> = core.serialization.list(
  core.serialization.lazy(() => getKnowledgeBaseSummaryUrlResponseModelDependentAgentsItem),
);

export declare namespace GetKnowledgeBaseSummaryUrlResponseModelDependentAgents {
  export type Raw = GetKnowledgeBaseSummaryUrlResponseModelDependentAgentsItem.Raw[];
}
