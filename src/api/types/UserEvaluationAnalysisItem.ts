import * as core from '../../core';
import {
  UserEvaluationAnalysisItemSource,
  userEvaluationAnalysisItemSource,
} from './UserEvaluationAnalysisItemSource';
import { Llm, llm } from './Llm';
import {
  UserEvaluationAnalysisItemScoring,
  userEvaluationAnalysisItemScoring,
} from './UserEvaluationAnalysisItemScoring';

export interface UserEvaluationAnalysisItem {
  name: string;
  source?: UserEvaluationAnalysisItemSource;
  /** LLM to use for this item. If unset, the attaching agent's analysis_llm default is used. */
  llm?: Llm;
  /** The prompt used to evaluate the conversation. */
  conversationGoalPrompt: string;
  /** Whether the attaching agent's knowledge base is used when evaluating this criterion. */
  useKnowledgeBase?: boolean;
  /** How this criterion is scored (binary or numeric_uniform). */
  scoring?: UserEvaluationAnalysisItemScoring;
}
/**
 * zurg schema for the UserEvaluationAnalysisItem model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const userEvaluationAnalysisItem: core.serialization.Schema<
  any,
  UserEvaluationAnalysisItem
> = core.serialization.object({
  name: core.serialization.string(),
  source: core.serialization.lazy(() => userEvaluationAnalysisItemSource).optional(),
  llm: core.serialization.lazy(() => llm).optional(),
  conversationGoalPrompt: core.serialization.property(
    'conversation_goal_prompt',
    core.serialization.string(),
  ),
  useKnowledgeBase: core.serialization.property(
    'use_knowledge_base',
    core.serialization.boolean().optional(),
  ),
  scoring: core.serialization.lazy(() => userEvaluationAnalysisItemScoring).optional(),
});
export const userEvaluationAnalysisItemResponse = userEvaluationAnalysisItem;
export const userEvaluationAnalysisItemRequest = userEvaluationAnalysisItem;
