import * as core from '../../core';
import { EvaluationSettingsOutput, evaluationSettingsOutput } from './EvaluationSettingsOutput';
import { WidgetConfig, widgetConfig } from './WidgetConfig';
import { AgentAnalysisItemsOutput, agentAnalysisItemsOutput } from './AgentAnalysisItemsOutput';
import {
  ConversationInitiationClientDataConfigOutput,
  conversationInitiationClientDataConfigOutput,
} from './ConversationInitiationClientDataConfigOutput';
import {
  AgentWorkspaceOverridesOutput,
  agentWorkspaceOverridesOutput,
} from './AgentWorkspaceOverridesOutput';
import { AgentTestingSettings, agentTestingSettings } from './AgentTestingSettings';
import { GuardrailsV1Output, guardrailsV1Output } from './GuardrailsV1Output';
import { AuthSettings, authSettings } from './AuthSettings';
import { AgentCallLimits, agentCallLimits } from './AgentCallLimits';
import { AgentQueueingConfig, agentQueueingConfig } from './AgentQueueingConfig';
import { PrivacyConfigOutput, privacyConfigOutput } from './PrivacyConfigOutput';
import { AgentTrustContext, agentTrustContext } from './AgentTrustContext';
import { Llm, llm } from './Llm';
import { TopicDiscoverySettings, topicDiscoverySettings } from './TopicDiscoverySettings';
import { SentimentAnalysisSettings, sentimentAnalysisSettings } from './SentimentAnalysisSettings';
import { AlertingSettingsResponse, alertingSettingsResponse_3 } from './AlertingSettingsResponse';
import { SafetyResponseModel, safetyResponseModel } from './SafetyResponseModel';
import { AnalysisProperty, analysisProperty } from './AnalysisProperty';
import { AnalysisScope, analysisScope } from './AnalysisScope';

export interface AgentPlatformSettingsResponseModel {
  /** Settings to evaluate an agent's performance.
Agents are evaluated against a set of criteria, with success being defined as meeting some combination of those criteria. */
  evaluation?: EvaluationSettingsOutput;
  widget?: WidgetConfig;
  /** Data collection fields, keyed by ID. Each field is stored as an analysis item attached to the agent (see analysis_items). */
  dataCollection?: Record<string, AnalysisProperty>;
  /** Scope per data collection item ID. Missing keys default to conversation scope. */
  dataCollectionScopes?: Record<string, AnalysisScope>;
  /** Analysis items (evaluation criteria and data collection fields) attached to the agent by reference. They are the source of truth for the agent's analysis. Writing evaluation.criteria or data_collection inline is still supported: a new entry creates an item, and changing an entry publishes a new version of its attached item, which every agent using that item picks up. To attach or detach an existing item, use the analysis item attachments endpoint. None means the agent has no attached items yet, and its inline fields are used as they are. */
  analysisItems?: AgentAnalysisItemsOutput;
  overrides?: ConversationInitiationClientDataConfigOutput;
  workspaceOverrides?: AgentWorkspaceOverridesOutput;
  /** Settings for agent testing configuration. */
  testing?: AgentTestingSettings;
  /** Whether the agent is archived */
  archived?: boolean;
  guardrails?: GuardrailsV1Output;
  /** Language for all conversation analysis outputs (summaries, titles, evaluation rationales, data collection rationales). If not set, the language will be inferred from the conversation. Must be one of the supported conversation languages. */
  summaryLanguage?: string;
  /** When enabled, a conversation transcript is automatically translated to the viewer's application language when they open the transcript page. If not set or false, transcripts are shown in their original language unless the viewer manually selects a translation. */
  autoTranslateTranscriptToAppLanguage?: boolean;
  auth?: AuthSettings;
  callLimits?: AgentCallLimits;
  queueingConfig?: AgentQueueingConfig;
  privacy?: PrivacyConfigOutput;
  /** The trust context in which the agent operates.

UNKNOWN: not yet classified (existing agents created before this feature).
LOW: serves untrusted external participants (e.g. customer support, sales) —
     outputs should be vetted and tool access scoped.
HIGH: serves the owner (e.g. personal assistant) — full tool access is appropriate. */
  trustContext?: AgentTrustContext;
  analysisLlm?: Llm;
  /** Per-agent topic-discovery configuration. Cadence and analysis window are
managed internally; this only exposes the customer-facing on/off toggle. */
  topicDiscovery?: TopicDiscoverySettings;
  sentimentAnalysis?: SentimentAnalysisSettings;
  /** Agent-level alerting configuration overriding workspace settings. */
  alerting?: AlertingSettingsResponse;
  safety?: SafetyResponseModel;
}
/**
 * zurg schema for the AgentPlatformSettingsResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentPlatformSettingsResponseModel: core.serialization.Schema<
  any,
  AgentPlatformSettingsResponseModel
> = core.serialization.object({
  evaluation: core.serialization.lazy(() => evaluationSettingsOutput).optional(),
  widget: core.serialization.lazy(() => widgetConfig).optional(),
  dataCollection: core.serialization.property(
    'data_collection',
    core.serialization
      .record(
        core.serialization.string(),
        core.serialization.lazy(() => analysisProperty),
      )
      .optional(),
  ),
  dataCollectionScopes: core.serialization.property(
    'data_collection_scopes',
    core.serialization
      .record(
        core.serialization.string(),
        core.serialization.lazy(() => analysisScope),
      )
      .optional(),
  ),
  analysisItems: core.serialization.property(
    'analysis_items',
    core.serialization.lazy(() => agentAnalysisItemsOutput).optional(),
  ),
  overrides: core.serialization.lazy(() => conversationInitiationClientDataConfigOutput).optional(),
  workspaceOverrides: core.serialization.property(
    'workspace_overrides',
    core.serialization.lazy(() => agentWorkspaceOverridesOutput).optional(),
  ),
  testing: core.serialization.lazy(() => agentTestingSettings).optional(),
  archived: core.serialization.boolean().optional(),
  guardrails: core.serialization.lazy(() => guardrailsV1Output).optional(),
  summaryLanguage: core.serialization.property(
    'summary_language',
    core.serialization.string().optional(),
  ),
  autoTranslateTranscriptToAppLanguage: core.serialization.property(
    'auto_translate_transcript_to_app_language',
    core.serialization.boolean().optional(),
  ),
  auth: core.serialization.lazy(() => authSettings).optional(),
  callLimits: core.serialization.property(
    'call_limits',
    core.serialization.lazy(() => agentCallLimits).optional(),
  ),
  queueingConfig: core.serialization.property(
    'queueing_config',
    core.serialization.lazy(() => agentQueueingConfig).optional(),
  ),
  privacy: core.serialization.lazy(() => privacyConfigOutput).optional(),
  trustContext: core.serialization.property(
    'trust_context',
    core.serialization.lazy(() => agentTrustContext).optional(),
  ),
  analysisLlm: core.serialization.property(
    'analysis_llm',
    core.serialization.lazy(() => llm).optional(),
  ),
  topicDiscovery: core.serialization.property(
    'topic_discovery',
    core.serialization.lazy(() => topicDiscoverySettings).optional(),
  ),
  sentimentAnalysis: core.serialization.property(
    'sentiment_analysis',
    core.serialization.lazy(() => sentimentAnalysisSettings).optional(),
  ),
  alerting: core.serialization.lazy(() => alertingSettingsResponse_3).optional(),
  safety: core.serialization.lazy(() => safetyResponseModel).optional(),
});
export const agentPlatformSettingsResponseModelResponse = agentPlatformSettingsResponseModel;
export const agentPlatformSettingsResponseModelRequest = agentPlatformSettingsResponseModel;
