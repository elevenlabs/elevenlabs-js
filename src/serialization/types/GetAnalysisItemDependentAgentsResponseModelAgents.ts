import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getAnalysisItemDependentAgentsResponseModelAgentsItem } from '../../api/types/GetAnalysisItemDependentAgentsResponseModelAgentsItem';
import type { GetAnalysisItemDependentAgentsResponseModelAgentsItem } from './GetAnalysisItemDependentAgentsResponseModelAgentsItem';

export const GetAnalysisItemDependentAgentsResponseModelAgents: core.serialization.Schema<
  GetAnalysisItemDependentAgentsResponseModelAgents.Raw,
  ElevenLabs.GetAnalysisItemDependentAgentsResponseModelAgents
> = core.serialization.list(
  core.serialization.lazy(() => getAnalysisItemDependentAgentsResponseModelAgentsItem),
);

export declare namespace GetAnalysisItemDependentAgentsResponseModelAgents {
  export type Raw = GetAnalysisItemDependentAgentsResponseModelAgentsItem.Raw[];
}
