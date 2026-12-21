import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentAnalysisItemsOutputDataCollectionItemRequest,
  agentAnalysisItemsOutputDataCollectionItemResponse,
} from '../../api/types/AgentAnalysisItemsOutputDataCollectionItem';
import type { AttachedSystemDataCollectionRef as _AttachedSystemDataCollectionRef } from './AttachedSystemDataCollectionRef';
import type { AttachedUserDataCollectionRef as _AttachedUserDataCollectionRef } from './AttachedUserDataCollectionRef';

export const AgentAnalysisItemsOutputDataCollectionItem: core.serialization.Schema<
  AgentAnalysisItemsOutputDataCollectionItem.Raw,
  ElevenLabs.AgentAnalysisItemsOutputDataCollectionItem
> = agentAnalysisItemsOutputDataCollectionItemResponse;

export declare namespace AgentAnalysisItemsOutputDataCollectionItem {
  export type Raw =
    | AgentAnalysisItemsOutputDataCollectionItem.User
    | AgentAnalysisItemsOutputDataCollectionItem.System;

  export interface User extends _AttachedUserDataCollectionRef.Raw {
    source: 'user';
  }
  export interface System extends _AttachedSystemDataCollectionRef.Raw {
    source: 'system';
  }
}
