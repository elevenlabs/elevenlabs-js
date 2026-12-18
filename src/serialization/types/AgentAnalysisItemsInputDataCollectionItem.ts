import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentAnalysisItemsInputDataCollectionItemRequest,
  agentAnalysisItemsInputDataCollectionItemResponse,
} from '../../api/types/AgentAnalysisItemsInputDataCollectionItem';
import type { AttachedSystemDataCollectionRef as _AttachedSystemDataCollectionRef } from './AttachedSystemDataCollectionRef';
import type { AttachedUserDataCollectionRef as _AttachedUserDataCollectionRef } from './AttachedUserDataCollectionRef';

export const AgentAnalysisItemsInputDataCollectionItem: core.serialization.Schema<
  AgentAnalysisItemsInputDataCollectionItem.Raw,
  ElevenLabs.AgentAnalysisItemsInputDataCollectionItem
> = agentAnalysisItemsInputDataCollectionItemResponse;

export declare namespace AgentAnalysisItemsInputDataCollectionItem {
  export type Raw =
    | AgentAnalysisItemsInputDataCollectionItem.User
    | AgentAnalysisItemsInputDataCollectionItem.System;

  export interface User extends _AttachedUserDataCollectionRef.Raw {
    source: 'user';
  }
  export interface System extends _AttachedSystemDataCollectionRef.Raw {
    source: 'system';
  }
}
