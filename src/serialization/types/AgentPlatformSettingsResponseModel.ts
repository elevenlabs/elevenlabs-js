import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentPlatformSettingsResponseModelRequest,
  agentPlatformSettingsResponseModelResponse,
} from '../../api/types/AgentPlatformSettingsResponseModel';
import type { AgentAnalysisItemsOutput } from './AgentAnalysisItemsOutput';
import type { AgentCallLimits } from './AgentCallLimits';
import type { AgentQueueingConfig } from './AgentQueueingConfig';
import type { AgentTestingSettings } from './AgentTestingSettings';
import type { AgentTrustContext } from './AgentTrustContext';
import type { AgentWorkspaceOverridesOutput } from './AgentWorkspaceOverridesOutput';
import type { AlertingSettingsResponse } from './AlertingSettingsResponse';
import type { AnalysisProperty } from './AnalysisProperty';
import type { AnalysisScope } from './AnalysisScope';
import type { AuthSettings } from './AuthSettings';
import type { ConversationInitiationClientDataConfigOutput } from './ConversationInitiationClientDataConfigOutput';
import type { EvaluationSettingsOutput } from './EvaluationSettingsOutput';
import type { GuardrailsV1Output } from './GuardrailsV1Output';
import type { Llm } from './Llm';
import type { PrivacyConfigOutput } from './PrivacyConfigOutput';
import type { SafetyResponseModel } from './SafetyResponseModel';
import type { SentimentAnalysisSettings } from './SentimentAnalysisSettings';
import type { TopicDiscoverySettings } from './TopicDiscoverySettings';
import type { WidgetConfig } from './WidgetConfig';

export const AgentPlatformSettingsResponseModel: core.serialization.Schema<
  AgentPlatformSettingsResponseModel.Raw,
  ElevenLabs.AgentPlatformSettingsResponseModel
> = agentPlatformSettingsResponseModelResponse;

export declare namespace AgentPlatformSettingsResponseModel {
  export interface Raw {
    evaluation?: EvaluationSettingsOutput.Raw | null;
    widget?: WidgetConfig.Raw | null;
    data_collection?: Record<string, AnalysisProperty.Raw> | null;
    data_collection_scopes?: Record<string, AnalysisScope.Raw> | null;
    analysis_items?: AgentAnalysisItemsOutput.Raw | null;
    overrides?: ConversationInitiationClientDataConfigOutput.Raw | null;
    workspace_overrides?: AgentWorkspaceOverridesOutput.Raw | null;
    testing?: AgentTestingSettings.Raw | null;
    archived?: boolean | null;
    guardrails?: GuardrailsV1Output.Raw | null;
    summary_language?: string | null;
    auto_translate_transcript_to_app_language?: boolean | null;
    auth?: AuthSettings.Raw | null;
    call_limits?: AgentCallLimits.Raw | null;
    queueing_config?: AgentQueueingConfig.Raw | null;
    privacy?: PrivacyConfigOutput.Raw | null;
    trust_context?: AgentTrustContext.Raw | null;
    analysis_llm?: Llm.Raw | null;
    topic_discovery?: TopicDiscoverySettings.Raw | null;
    sentiment_analysis?: SentimentAnalysisSettings.Raw | null;
    alerting?: AlertingSettingsResponse.Raw | null;
    safety?: SafetyResponseModel.Raw | null;
  }
}
