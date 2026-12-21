import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  runConversationEvaluationsRequestRequest,
  runConversationEvaluationsRequestResponse,
} from '../../../../../../../../api/resources/agents/resources/conversations/resources/analysis/types/RunConversationEvaluationsRequest';
import type { AnalysisScope } from '../../../../../../../types/AnalysisScope';

export const RunConversationEvaluationsRequest: core.serialization.Schema<
  RunConversationEvaluationsRequest.Raw,
  ElevenLabs.agents.conversations.analysis.RunConversationEvaluationsRequest
> = runConversationEvaluationsRequestResponse;

export declare namespace RunConversationEvaluationsRequest {
  export interface Raw {
    evaluation_id: string;
    scope?: AnalysisScope.Raw | null;
    evaluated_agent_id?: string | null;
    evaluated_branch_id?: string | null;
  }
}
