import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  updateAgentRequestRequest,
  updateAgentRequestResponse,
} from '../../../../api/resources/agents/types/UpdateAgentRequest';
import type { AgentPlatformSettingsRequestModel } from '../../../types/AgentPlatformSettingsRequestModel';
import type { AgentWorkflowRequestModel } from '../../../types/AgentWorkflowRequestModel';
import type { ConversationalConfig } from '../../../types/ConversationalConfig';
import type { ProcedureVersionRef } from '../../../types/ProcedureVersionRef';

export const UpdateAgentRequest: core.serialization.Schema<
  UpdateAgentRequest.Raw,
  ElevenLabs.agents.UpdateAgentRequest
> = updateAgentRequestResponse as unknown as core.serialization.Schema<
  UpdateAgentRequest.Raw,
  ElevenLabs.agents.UpdateAgentRequest
>;

export declare namespace UpdateAgentRequest {
  export interface Raw {
    conversation_config?: ConversationalConfig.Raw | null;
    platform_settings?: AgentPlatformSettingsRequestModel.Raw | null;
    workflow?: AgentWorkflowRequestModel.Raw | null;
    name?: string | null;
    tags?: string[] | null;
    version_description?: string | null;
    procedures?: Record<string, ProcedureVersionRef.Raw> | null;
  }
}
