import * as core from '../../core';
import {
  AttachedUserDataCollectionRef as _AttachedUserDataCollectionRef,
  attachedUserDataCollectionRef,
} from './AttachedUserDataCollectionRef';
import {
  AttachedSystemDataCollectionRef as _AttachedSystemDataCollectionRef,
  attachedSystemDataCollectionRef,
} from './AttachedSystemDataCollectionRef';

export type AgentAnalysisItemsInputDataCollectionItem =
  | AgentAnalysisItemsInputDataCollectionItem.User
  | AgentAnalysisItemsInputDataCollectionItem.System;

export namespace AgentAnalysisItemsInputDataCollectionItem {
  export interface User extends _AttachedUserDataCollectionRef {
    source: 'user';
  }
  export interface System extends _AttachedSystemDataCollectionRef {
    source: 'system';
  }
}

export const agentAnalysisItemsInputDataCollectionItem: core.serialization.Schema<
  any,
  AgentAnalysisItemsInputDataCollectionItem
> = core.serialization.union(core.serialization.discriminant('source', 'source'), {
  user: core.serialization.lazyObject(
    () => attachedUserDataCollectionRef as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  system: core.serialization.lazyObject(
    () => attachedSystemDataCollectionRef as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const agentAnalysisItemsInputDataCollectionItemResponse =
  agentAnalysisItemsInputDataCollectionItem;
export const agentAnalysisItemsInputDataCollectionItemRequest =
  agentAnalysisItemsInputDataCollectionItem;
