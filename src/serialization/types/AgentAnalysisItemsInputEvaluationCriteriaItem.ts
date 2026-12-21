import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentAnalysisItemsInputEvaluationCriteriaItemRequest,
  agentAnalysisItemsInputEvaluationCriteriaItemResponse,
} from '../../api/types/AgentAnalysisItemsInputEvaluationCriteriaItem';
import type { AttachedSystemEvaluationRef as _AttachedSystemEvaluationRef } from './AttachedSystemEvaluationRef';
import type { AttachedUserEvaluationRef as _AttachedUserEvaluationRef } from './AttachedUserEvaluationRef';

export const AgentAnalysisItemsInputEvaluationCriteriaItem: core.serialization.Schema<
  AgentAnalysisItemsInputEvaluationCriteriaItem.Raw,
  ElevenLabs.AgentAnalysisItemsInputEvaluationCriteriaItem
> = agentAnalysisItemsInputEvaluationCriteriaItemResponse;

export declare namespace AgentAnalysisItemsInputEvaluationCriteriaItem {
  export type Raw =
    | AgentAnalysisItemsInputEvaluationCriteriaItem.User
    | AgentAnalysisItemsInputEvaluationCriteriaItem.System;

  export interface User extends _AttachedUserEvaluationRef.Raw {
    source: 'user';
  }
  export interface System extends _AttachedSystemEvaluationRef.Raw {
    source: 'system';
  }
}
