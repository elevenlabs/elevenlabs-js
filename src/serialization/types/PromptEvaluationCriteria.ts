import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  promptEvaluationCriteriaRequest,
  promptEvaluationCriteriaResponse,
} from '../../api/types/PromptEvaluationCriteria';
import type { AnalysisScope } from './AnalysisScope';
import type { CriteriaScoringMode } from './CriteriaScoringMode';
import type { Llm } from './Llm';
import type { PromptEvaluationCriteriaType } from './PromptEvaluationCriteriaType';

export const PromptEvaluationCriteria: core.serialization.Schema<
  PromptEvaluationCriteria.Raw,
  ElevenLabs.PromptEvaluationCriteria
> = promptEvaluationCriteriaResponse;

export declare namespace PromptEvaluationCriteria {
  export interface Raw {
    id: string;
    name: string;
    type?: PromptEvaluationCriteriaType.Raw | null;
    conversation_goal_prompt: string;
    use_knowledge_base?: boolean | null;
    scope?: AnalysisScope.Raw | null;
    llm?: Llm.Raw | null;
    scoring_mode?: CriteriaScoringMode.Raw | null;
    max_score?: number | null;
    score_instructions?: string | null;
  }
}
