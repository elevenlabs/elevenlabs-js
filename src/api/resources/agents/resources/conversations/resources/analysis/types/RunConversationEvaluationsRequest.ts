import * as core from '../../../../../../../../core';
import { AnalysisScope, analysisScope } from '../../../../../../../types/AnalysisScope';

export interface RunConversationEvaluationsRequest {
  /** ID of the single evaluation criterion to rerun. */
  evaluationId: string;
  scope?: AnalysisScope;
  /** ID of the agent whose evaluation result to rerun, for conversations that transferred between agents. If omitted, a conversation-scoped evaluation reruns for the agent that started the conversation. */
  evaluatedAgentId?: string;
  /** Branch of `evaluated_agent_id` whose evaluation result to rerun, for conversations that visited the agent on more than one branch. If omitted, the result reruns for every branch of that agent. */
  evaluatedBranchId?: string;
}
/**
 * zurg schema for the RunConversationEvaluationsRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const runConversationEvaluationsRequest: core.serialization.Schema<
  any,
  RunConversationEvaluationsRequest
> = core.serialization.object({
  evaluationId: core.serialization.property('evaluation_id', core.serialization.string()),
  scope: core.serialization.lazy(() => analysisScope).optional(),
  evaluatedAgentId: core.serialization.property(
    'evaluated_agent_id',
    core.serialization.string().optional(),
  ),
  evaluatedBranchId: core.serialization.property(
    'evaluated_branch_id',
    core.serialization.string().optional(),
  ),
});
export const runConversationEvaluationsRequestResponse = runConversationEvaluationsRequest;
export const runConversationEvaluationsRequestRequest = runConversationEvaluationsRequest;
