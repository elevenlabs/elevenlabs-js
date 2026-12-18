import * as core from '../../core';
import {
  PromptEvaluationCriteriaType,
  promptEvaluationCriteriaType,
} from './PromptEvaluationCriteriaType';
import { AnalysisScope, analysisScope } from './AnalysisScope';
import { Llm, llm } from './Llm';
import { CriteriaScoringMode, criteriaScoringMode } from './CriteriaScoringMode';

/**
 * An evaluation using the transcript and a prompt for a yes/no achieved answer
 */
export interface PromptEvaluationCriteria {
  /** The unique identifier for the evaluation criteria */
  id: string;
  name: string;
  /** The type of evaluation criteria */
  type?: PromptEvaluationCriteriaType;
  /** The prompt that the agent should use to evaluate the conversation */
  conversationGoalPrompt: string;
  /** When evaluating the prompt, should the agent's knowledge base be used. */
  useKnowledgeBase?: boolean;
  scope?: AnalysisScope;
  /** LLM model to use for this evaluation criteria. If not set, uses agent's analysis_llm default. */
  llm?: Llm;
  scoringMode?: CriteriaScoringMode;
  /** Maximum value of the numeric score scale (minimum is always 0). Only used when scoring_mode is 'numeric_uniform'. */
  maxScore?: number;
  /** Optional free-text instructions describing how to assign values on the numeric scale. Only used when scoring_mode is 'numeric_uniform'. */
  scoreInstructions?: string;
}
/**
 * zurg schema for the PromptEvaluationCriteria model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const promptEvaluationCriteria: core.serialization.Schema<any, PromptEvaluationCriteria> =
  core.serialization.object({
    id: core.serialization.string(),
    name: core.serialization.string(),
    type: core.serialization.lazy(() => promptEvaluationCriteriaType).optional(),
    conversationGoalPrompt: core.serialization.property(
      'conversation_goal_prompt',
      core.serialization.string(),
    ),
    useKnowledgeBase: core.serialization.property(
      'use_knowledge_base',
      core.serialization.boolean().optional(),
    ),
    scope: core.serialization.lazy(() => analysisScope).optional(),
    llm: core.serialization.lazy(() => llm).optional(),
    scoringMode: core.serialization.property(
      'scoring_mode',
      core.serialization.lazy(() => criteriaScoringMode).optional(),
    ),
    maxScore: core.serialization.property('max_score', core.serialization.number().optional()),
    scoreInstructions: core.serialization.property(
      'score_instructions',
      core.serialization.string().optional(),
    ),
  });
export const promptEvaluationCriteriaResponse = promptEvaluationCriteria;
export const promptEvaluationCriteriaRequest = promptEvaluationCriteria;
