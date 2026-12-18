import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentAnalysisItemsOutputDataCollectionItem } from '../../api/types/AgentAnalysisItemsOutputDataCollectionItem';
import type { AgentAnalysisItemsOutputDataCollectionItem } from './AgentAnalysisItemsOutputDataCollectionItem';

export const AgentAnalysisItemsOutputDataCollection: core.serialization.Schema<
  AgentAnalysisItemsOutputDataCollection.Raw,
  ElevenLabs.AgentAnalysisItemsOutputDataCollection
> = core.serialization.list(
  core.serialization.lazy(() => agentAnalysisItemsOutputDataCollectionItem),
);

export declare namespace AgentAnalysisItemsOutputDataCollection {
  export type Raw = AgentAnalysisItemsOutputDataCollectionItem.Raw[];
}
