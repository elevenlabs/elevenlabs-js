import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentAnalysisItemsInputDataCollectionItem } from '../../api/types/AgentAnalysisItemsInputDataCollectionItem';
import type { AgentAnalysisItemsInputDataCollectionItem } from './AgentAnalysisItemsInputDataCollectionItem';

export const AgentAnalysisItemsInputDataCollection: core.serialization.Schema<
  AgentAnalysisItemsInputDataCollection.Raw,
  ElevenLabs.AgentAnalysisItemsInputDataCollection
> = core.serialization.list(
  core.serialization.lazy(() => agentAnalysisItemsInputDataCollectionItem),
);

export declare namespace AgentAnalysisItemsInputDataCollection {
  export type Raw = AgentAnalysisItemsInputDataCollectionItem.Raw[];
}
