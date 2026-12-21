import * as core from '../../core';
import {
  ConversationDeletionSettings,
  conversationDeletionSettings,
} from './ConversationDeletionSettings';
import {
  ConversationHistoryFeedbackCommonModel,
  conversationHistoryFeedbackCommonModel,
} from './ConversationHistoryFeedbackCommonModel';
import { AuthorizationMethod, authorizationMethod } from './AuthorizationMethod';
import {
  ConversationChargingCommonModel,
  conversationChargingCommonModel,
} from './ConversationChargingCommonModel';
import {
  ConversationHistoryMetadataCommonModelPhoneCall,
  conversationHistoryMetadataCommonModelPhoneCall,
} from './ConversationHistoryMetadataCommonModelPhoneCall';
import {
  ConversationHistoryBatchCallModel,
  conversationHistoryBatchCallModel,
} from './ConversationHistoryBatchCallModel';
import {
  BatchCallingCampaignInformation,
  batchCallingCampaignInformation,
} from './BatchCallingCampaignInformation';
import {
  ConversationHistoryErrorCommonModel,
  conversationHistoryErrorCommonModel,
} from './ConversationHistoryErrorCommonModel';
import {
  ConversationHistoryRagUsageCommonModel,
  conversationHistoryRagUsageCommonModel,
} from './ConversationHistoryRagUsageCommonModel';
import { FeaturesUsageCommonModel, featuresUsageCommonModel } from './FeaturesUsageCommonModel';
import {
  ConversationHistoryElevenAssistantCommonModel,
  conversationHistoryElevenAssistantCommonModel,
} from './ConversationHistoryElevenAssistantCommonModel';
import {
  ConversationInitiationSource,
  conversationInitiationSource,
} from './ConversationInitiationSource';
import { AsyncConversationMetadata, asyncConversationMetadata } from './AsyncConversationMetadata';
import { WhatsAppConversationInfo, whatsAppConversationInfo } from './WhatsAppConversationInfo';
import { SmsConversationInfo, smsConversationInfo } from './SmsConversationInfo';
import { AgentDefinitionSource, agentDefinitionSource } from './AgentDefinitionSource';
import {
  ConversationVoiceRewardModel,
  conversationVoiceRewardModel,
} from './ConversationVoiceRewardModel';
import { PostCallWebhookDelivery, postCallWebhookDelivery } from './PostCallWebhookDelivery';

export interface ConversationHistoryMetadataCommonModel {
  startTimeUnixSecs: number;
  acceptedTimeUnixSecs?: number;
  callDurationSecs: number;
  /** Seconds the caller was held in the concurrency wait queue. Excluded from call_duration_secs and from billed time. None when the conversation was never queued. */
  queueWaitSecs?: number;
  cost?: number;
  deletionSettings?: ConversationDeletionSettings;
  feedback?: ConversationHistoryFeedbackCommonModel;
  authorizationMethod?: AuthorizationMethod;
  charging?: ConversationChargingCommonModel;
  phoneCall?: ConversationHistoryMetadataCommonModelPhoneCall;
  batchCall?: ConversationHistoryBatchCallModel;
  campaign?: BatchCallingCampaignInformation;
  terminationReason?: string;
  error?: ConversationHistoryErrorCommonModel;
  warnings?: string[];
  mainLanguage?: string;
  ragUsage?: ConversationHistoryRagUsageCommonModel;
  textOnly?: boolean;
  featuresUsage?: FeaturesUsageCommonModel;
  elevenAssistant?: ConversationHistoryElevenAssistantCommonModel;
  initiatorId?: string;
  /** Enum representing the possible sources for conversation initiation. */
  conversationInitiationSource?: ConversationInitiationSource;
  conversationInitiationSourceVersion?: string;
  timezone?: string;
  asyncMetadata?: AsyncConversationMetadata;
  whatsapp?: WhatsAppConversationInfo;
  sms?: SmsConversationInfo;
  agentCreatedFrom?: AgentDefinitionSource;
  agentLastUpdatedFrom?: AgentDefinitionSource;
  voiceRewards?: ConversationVoiceRewardModel[];
  /** Delivery status of each post-call webhook event the conversation's webhook settings send. Unset until the conversation's post-call webhooks run, and for conversations from before this field was added. */
  postCallWebhooks?: Record<string, PostCallWebhookDelivery>;
  /** Total fiat cost of the conversation in USD, i.e. the sum of the LLM price and the non-LLM platform price (the fiat analogue of ``cost``). ``None`` when neither is set (e.g. conversations that predate fiat cost tracking). */
  costFiat?: number;
}
/**
 * zurg schema for the ConversationHistoryMetadataCommonModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationHistoryMetadataCommonModel: core.serialization.Schema<
  any,
  ConversationHistoryMetadataCommonModel
> = core.serialization.object({
  startTimeUnixSecs: core.serialization.property(
    'start_time_unix_secs',
    core.serialization.number(),
  ),
  acceptedTimeUnixSecs: core.serialization.property(
    'accepted_time_unix_secs',
    core.serialization.number().optional(),
  ),
  callDurationSecs: core.serialization.property('call_duration_secs', core.serialization.number()),
  queueWaitSecs: core.serialization.property(
    'queue_wait_secs',
    core.serialization.number().optional(),
  ),
  cost: core.serialization.number().optional(),
  deletionSettings: core.serialization.property(
    'deletion_settings',
    core.serialization.lazy(() => conversationDeletionSettings).optional(),
  ),
  feedback: core.serialization.lazy(() => conversationHistoryFeedbackCommonModel).optional(),
  authorizationMethod: core.serialization.property(
    'authorization_method',
    core.serialization.lazy(() => authorizationMethod).optional(),
  ),
  charging: core.serialization.lazy(() => conversationChargingCommonModel).optional(),
  phoneCall: core.serialization.property(
    'phone_call',
    core.serialization.lazy(() => conversationHistoryMetadataCommonModelPhoneCall).optional(),
  ),
  batchCall: core.serialization.property(
    'batch_call',
    core.serialization.lazy(() => conversationHistoryBatchCallModel).optional(),
  ),
  campaign: core.serialization.lazy(() => batchCallingCampaignInformation).optional(),
  terminationReason: core.serialization.property(
    'termination_reason',
    core.serialization.string().optional(),
  ),
  error: core.serialization.lazy(() => conversationHistoryErrorCommonModel).optional(),
  warnings: core.serialization.list(core.serialization.string()).optional(),
  mainLanguage: core.serialization.property(
    'main_language',
    core.serialization.string().optional(),
  ),
  ragUsage: core.serialization.property(
    'rag_usage',
    core.serialization.lazy(() => conversationHistoryRagUsageCommonModel).optional(),
  ),
  textOnly: core.serialization.property('text_only', core.serialization.boolean().optional()),
  featuresUsage: core.serialization.property(
    'features_usage',
    core.serialization.lazy(() => featuresUsageCommonModel).optional(),
  ),
  elevenAssistant: core.serialization.property(
    'eleven_assistant',
    core.serialization.lazy(() => conversationHistoryElevenAssistantCommonModel).optional(),
  ),
  initiatorId: core.serialization.property('initiator_id', core.serialization.string().optional()),
  conversationInitiationSource: core.serialization.property(
    'conversation_initiation_source',
    core.serialization.lazy(() => conversationInitiationSource).optional(),
  ),
  conversationInitiationSourceVersion: core.serialization.property(
    'conversation_initiation_source_version',
    core.serialization.string().optional(),
  ),
  timezone: core.serialization.string().optional(),
  asyncMetadata: core.serialization.property(
    'async_metadata',
    core.serialization.lazy(() => asyncConversationMetadata).optional(),
  ),
  whatsapp: core.serialization.lazy(() => whatsAppConversationInfo).optional(),
  sms: core.serialization.lazy(() => smsConversationInfo).optional(),
  agentCreatedFrom: core.serialization.property(
    'agent_created_from',
    core.serialization.lazy(() => agentDefinitionSource).optional(),
  ),
  agentLastUpdatedFrom: core.serialization.property(
    'agent_last_updated_from',
    core.serialization.lazy(() => agentDefinitionSource).optional(),
  ),
  voiceRewards: core.serialization.property(
    'voice_rewards',
    core.serialization.list(core.serialization.lazy(() => conversationVoiceRewardModel)).optional(),
  ),
  postCallWebhooks: core.serialization.property(
    'post_call_webhooks',
    core.serialization
      .record(
        core.serialization.string(),
        core.serialization.lazy(() => postCallWebhookDelivery),
      )
      .optional(),
  ),
  costFiat: core.serialization.property('cost_fiat', core.serialization.number().optional()),
});
export const conversationHistoryMetadataCommonModelResponse =
  conversationHistoryMetadataCommonModel;
export const conversationHistoryMetadataCommonModelRequest = conversationHistoryMetadataCommonModel;
