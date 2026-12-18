import * as core from '../../core';
import {
  AttachedUserEvaluationRef as _AttachedUserEvaluationRef,
  attachedUserEvaluationRef,
} from './AttachedUserEvaluationRef';
import {
  AttachedSystemEvaluationRef as _AttachedSystemEvaluationRef,
  attachedSystemEvaluationRef,
} from './AttachedSystemEvaluationRef';

export type AgentAnalysisItemsInputEvaluationCriteriaItem =
  | AgentAnalysisItemsInputEvaluationCriteriaItem.User
  | AgentAnalysisItemsInputEvaluationCriteriaItem.System;

export namespace AgentAnalysisItemsInputEvaluationCriteriaItem {
  export interface User extends _AttachedUserEvaluationRef {
    source: 'user';
  }
  export interface System extends _AttachedSystemEvaluationRef {
    source: 'system';
  }
}

export const agentAnalysisItemsInputEvaluationCriteriaItem: core.serialization.Schema<
  any,
  AgentAnalysisItemsInputEvaluationCriteriaItem
> = core.serialization.union(core.serialization.discriminant('source', 'source'), {
  user: core.serialization.lazyObject(
    () => attachedUserEvaluationRef as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  system: core.serialization.lazyObject(
    () => attachedSystemEvaluationRef as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const agentAnalysisItemsInputEvaluationCriteriaItemResponse =
  agentAnalysisItemsInputEvaluationCriteriaItem;
export const agentAnalysisItemsInputEvaluationCriteriaItemRequest =
  agentAnalysisItemsInputEvaluationCriteriaItem;
