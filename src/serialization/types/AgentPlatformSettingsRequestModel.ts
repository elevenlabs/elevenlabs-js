import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentPlatformSettingsRequestModelRequest,
  agentPlatformSettingsRequestModelResponse,
} from '../../api/types/AgentPlatformSettingsRequestModel';
import type { AgentAnalysisItemsInput } from './AgentAnalysisItemsInput';
import type { AgentCallLimits } from './AgentCallLimits';
import type { AgentQueueingConfig } from './AgentQueueingConfig';
import type { AgentTestingSettings } from './AgentTestingSettings';
import type { AgentTrustContext } from './AgentTrustContext';
import type { AgentWorkspaceOverridesInput } from './AgentWorkspaceOverridesInput';
import type { AlertingSettings } from './AlertingSettings';
import type { AnalysisProperty } from './AnalysisProperty';
import type { AnalysisScope } from './AnalysisScope';
import type { AuthSettings } from './AuthSettings';
import type { ConversationInitiationClientDataConfigInput } from './ConversationInitiationClientDataConfigInput';
import type { EvaluationSettingsInput } from './EvaluationSettingsInput';
import type { GuardrailsV1Input } from './GuardrailsV1Input';
import type { Llm } from './Llm';
import type { PrivacyConfigInput } from './PrivacyConfigInput';
import type { SentimentAnalysisSettings } from './SentimentAnalysisSettings';
import type { TopicDiscoverySettings } from './TopicDiscoverySettings';
import type { WidgetConfig } from './WidgetConfig';

export const AgentPlatformSettingsRequestModel: core.serialization.Schema<
  AgentPlatformSettingsRequestModel.Raw,
  ElevenLabs.AgentPlatformSettingsRequestModel
> = agentPlatformSettingsRequestModelResponse;

export declare namespace AgentPlatformSettingsRequestModel {
  export interface Raw {
    evaluation?: EvaluationSettingsInput.Raw | null;
    widget?: WidgetConfig.Raw | null;
    data_collection?: Record<string, AnalysisProperty.Raw> | null;
    data_collection_scopes?: Record<string, AnalysisScope.Raw> | null;
    analysis_items?: AgentAnalysisItemsInput.Raw | null;
    overrides?: ConversationInitiationClientDataConfigInput.Raw | null;
    workspace_overrides?: AgentWorkspaceOverridesInput.Raw | null;
    testing?: AgentTestingSettings.Raw | null;
    archived?: boolean | null;
    guardrails?: GuardrailsV1Input.Raw | null;
    summary_language?: string | null;
    auto_translate_transcript_to_app_language?: boolean | null;
    auth?: AuthSettings.Raw | null;
    call_limits?: AgentCallLimits.Raw | null;
    queueing_config?: AgentQueueingConfig.Raw | null;
    privacy?: PrivacyConfigInput.Raw | null;
    trust_context?: AgentTrustContext.Raw | null;
    analysis_llm?: Llm.Raw | null;
    topic_discovery?: TopicDiscoverySettings.Raw | null;
    sentiment_analysis?: SentimentAnalysisSettings.Raw | null;
    alerting?: AlertingSettings.Raw | null;
  }
}
