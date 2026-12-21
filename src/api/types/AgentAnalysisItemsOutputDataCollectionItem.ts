import * as core from '../../core';
import {
  AttachedUserDataCollectionRef as _AttachedUserDataCollectionRef,
  attachedUserDataCollectionRef,
} from './AttachedUserDataCollectionRef';
import {
  AttachedSystemDataCollectionRef as _AttachedSystemDataCollectionRef,
  attachedSystemDataCollectionRef,
} from './AttachedSystemDataCollectionRef';

export type AgentAnalysisItemsOutputDataCollectionItem =
  | AgentAnalysisItemsOutputDataCollectionItem.User
  | AgentAnalysisItemsOutputDataCollectionItem.System;

export namespace AgentAnalysisItemsOutputDataCollectionItem {
  export interface User extends _AttachedUserDataCollectionRef {
    source: 'user';
  }
  export interface System extends _AttachedSystemDataCollectionRef {
    source: 'system';
  }
}

export const agentAnalysisItemsOutputDataCollectionItem: core.serialization.Schema<
  any,
  AgentAnalysisItemsOutputDataCollectionItem
> = core.serialization.union(core.serialization.discriminant('source', 'source'), {
  user: core.serialization.lazyObject(
    () => attachedUserDataCollectionRef as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  system: core.serialization.lazyObject(
    () => attachedSystemDataCollectionRef as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const agentAnalysisItemsOutputDataCollectionItemResponse =
  agentAnalysisItemsOutputDataCollectionItem;
export const agentAnalysisItemsOutputDataCollectionItemRequest =
  agentAnalysisItemsOutputDataCollectionItem;
