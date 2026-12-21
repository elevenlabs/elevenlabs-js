import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentAnalysisItemsOutputEvaluationCriteriaItemRequest,
  agentAnalysisItemsOutputEvaluationCriteriaItemResponse,
} from '../../api/types/AgentAnalysisItemsOutputEvaluationCriteriaItem';
import type { AttachedSystemEvaluationRef as _AttachedSystemEvaluationRef } from './AttachedSystemEvaluationRef';
import type { AttachedUserEvaluationRef as _AttachedUserEvaluationRef } from './AttachedUserEvaluationRef';

export const AgentAnalysisItemsOutputEvaluationCriteriaItem: core.serialization.Schema<
  AgentAnalysisItemsOutputEvaluationCriteriaItem.Raw,
  ElevenLabs.AgentAnalysisItemsOutputEvaluationCriteriaItem
> = agentAnalysisItemsOutputEvaluationCriteriaItemResponse;

export declare namespace AgentAnalysisItemsOutputEvaluationCriteriaItem {
  export type Raw =
    | AgentAnalysisItemsOutputEvaluationCriteriaItem.User
    | AgentAnalysisItemsOutputEvaluationCriteriaItem.System;

  export interface User extends _AttachedUserEvaluationRef.Raw {
    source: 'user';
  }
  export interface System extends _AttachedSystemEvaluationRef.Raw {
    source: 'system';
  }
}
