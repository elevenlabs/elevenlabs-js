import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getKnowledgeBaseSummaryFolderResponseModelDependentAgentsItem } from '../../api/types/GetKnowledgeBaseSummaryFolderResponseModelDependentAgentsItem';
import type { GetKnowledgeBaseSummaryFolderResponseModelDependentAgentsItem } from './GetKnowledgeBaseSummaryFolderResponseModelDependentAgentsItem';

export const GetKnowledgeBaseSummaryFolderResponseModelDependentAgents: core.serialization.Schema<
  GetKnowledgeBaseSummaryFolderResponseModelDependentAgents.Raw,
  ElevenLabs.GetKnowledgeBaseSummaryFolderResponseModelDependentAgents
> = core.serialization.list(
  core.serialization.lazy(() => getKnowledgeBaseSummaryFolderResponseModelDependentAgentsItem),
);

export declare namespace GetKnowledgeBaseSummaryFolderResponseModelDependentAgents {
  export type Raw = GetKnowledgeBaseSummaryFolderResponseModelDependentAgentsItem.Raw[];
}
