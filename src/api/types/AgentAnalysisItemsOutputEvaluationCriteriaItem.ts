import * as core from '../../core';
import {
  AttachedUserEvaluationRef as _AttachedUserEvaluationRef,
  attachedUserEvaluationRef,
} from './AttachedUserEvaluationRef';
import {
  AttachedSystemEvaluationRef as _AttachedSystemEvaluationRef,
  attachedSystemEvaluationRef,
} from './AttachedSystemEvaluationRef';

export type AgentAnalysisItemsOutputEvaluationCriteriaItem =
  | AgentAnalysisItemsOutputEvaluationCriteriaItem.User
  | AgentAnalysisItemsOutputEvaluationCriteriaItem.System;

export namespace AgentAnalysisItemsOutputEvaluationCriteriaItem {
  export interface User extends _AttachedUserEvaluationRef {
    source: 'user';
  }
  export interface System extends _AttachedSystemEvaluationRef {
    source: 'system';
  }
}

export const agentAnalysisItemsOutputEvaluationCriteriaItem: core.serialization.Schema<
  any,
  AgentAnalysisItemsOutputEvaluationCriteriaItem
> = core.serialization.union(core.serialization.discriminant('source', 'source'), {
  user: core.serialization.lazyObject(
    () => attachedUserEvaluationRef as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  system: core.serialization.lazyObject(
    () => attachedSystemEvaluationRef as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const agentAnalysisItemsOutputEvaluationCriteriaItemResponse =
  agentAnalysisItemsOutputEvaluationCriteriaItem;
export const agentAnalysisItemsOutputEvaluationCriteriaItemRequest =
  agentAnalysisItemsOutputEvaluationCriteriaItem;
