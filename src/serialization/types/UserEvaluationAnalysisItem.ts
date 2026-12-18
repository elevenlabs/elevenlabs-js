import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  userEvaluationAnalysisItemRequest,
  userEvaluationAnalysisItemResponse,
} from '../../api/types/UserEvaluationAnalysisItem';
import type { Llm } from './Llm';
import type { UserEvaluationAnalysisItemScoring } from './UserEvaluationAnalysisItemScoring';
import type { UserEvaluationAnalysisItemSource } from './UserEvaluationAnalysisItemSource';

export const UserEvaluationAnalysisItem: core.serialization.Schema<
  UserEvaluationAnalysisItem.Raw,
  ElevenLabs.UserEvaluationAnalysisItem
> = userEvaluationAnalysisItemResponse;

export declare namespace UserEvaluationAnalysisItem {
  export interface Raw {
    name: string;
    source?: UserEvaluationAnalysisItemSource.Raw | null;
    llm?: Llm.Raw | null;
    conversation_goal_prompt: string;
    use_knowledge_base?: boolean | null;
    scoring?: UserEvaluationAnalysisItemScoring.Raw | null;
  }
}
