import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  adhocAgentConfigOverrideForTestRequestModelRequest,
  adhocAgentConfigOverrideForTestRequestModelResponse,
} from '../../api/types/AdhocAgentConfigOverrideForTestRequestModel';
import type { AgentPlatformSettingsRequestModel } from './AgentPlatformSettingsRequestModel';
import type { AgentWorkflowRequestModel } from './AgentWorkflowRequestModel';
import type { ConversationalConfig } from './ConversationalConfig';

export const AdhocAgentConfigOverrideForTestRequestModel: core.serialization.Schema<
  AdhocAgentConfigOverrideForTestRequestModel.Raw,
  ElevenLabs.AdhocAgentConfigOverrideForTestRequestModel
> = adhocAgentConfigOverrideForTestRequestModelResponse;

export declare namespace AdhocAgentConfigOverrideForTestRequestModel {
  export interface Raw {
    conversation_config?: ConversationalConfig.Raw | null;
    platform_settings?: AgentPlatformSettingsRequestModel.Raw | null;
    workflow?: AgentWorkflowRequestModel.Raw | null;
  }
}
