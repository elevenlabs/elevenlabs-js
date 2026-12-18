import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getKnowledgeBaseDependentAgentsResponseModelAgentsItem } from '../../api/types/GetKnowledgeBaseDependentAgentsResponseModelAgentsItem';
import type { GetKnowledgeBaseDependentAgentsResponseModelAgentsItem } from './GetKnowledgeBaseDependentAgentsResponseModelAgentsItem';

export const GetKnowledgeBaseDependentAgentsResponseModelAgents: core.serialization.Schema<
  GetKnowledgeBaseDependentAgentsResponseModelAgents.Raw,
  ElevenLabs.GetKnowledgeBaseDependentAgentsResponseModelAgents
> = core.serialization.list(
  core.serialization.lazy(() => getKnowledgeBaseDependentAgentsResponseModelAgentsItem),
);

export declare namespace GetKnowledgeBaseDependentAgentsResponseModelAgents {
  export type Raw = GetKnowledgeBaseDependentAgentsResponseModelAgentsItem.Raw[];
}
