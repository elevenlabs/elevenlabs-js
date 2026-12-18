import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryMetadataCommonModelRequest,
  conversationHistoryMetadataCommonModelResponse,
} from '../../api/types/ConversationHistoryMetadataCommonModel';
import type { AgentDefinitionSource } from './AgentDefinitionSource';
import type { AsyncConversationMetadata } from './AsyncConversationMetadata';
import type { AuthorizationMethod } from './AuthorizationMethod';
import type { BatchCallingCampaignInformation } from './BatchCallingCampaignInformation';
import type { ConversationChargingCommonModel } from './ConversationChargingCommonModel';
import type { ConversationDeletionSettings } from './ConversationDeletionSettings';
import type { ConversationHistoryBatchCallModel } from './ConversationHistoryBatchCallModel';
import type { ConversationHistoryElevenAssistantCommonModel } from './ConversationHistoryElevenAssistantCommonModel';
import type { ConversationHistoryErrorCommonModel } from './ConversationHistoryErrorCommonModel';
import type { ConversationHistoryFeedbackCommonModel } from './ConversationHistoryFeedbackCommonModel';
import type { ConversationHistoryMetadataCommonModelPhoneCall } from './ConversationHistoryMetadataCommonModelPhoneCall';
import type { ConversationHistoryRagUsageCommonModel } from './ConversationHistoryRagUsageCommonModel';
import type { ConversationInitiationSource } from './ConversationInitiationSource';
import type { ConversationVoiceRewardModel } from './ConversationVoiceRewardModel';
import type { FeaturesUsageCommonModel } from './FeaturesUsageCommonModel';
import type { PostCallWebhookDelivery } from './PostCallWebhookDelivery';
import type { SmsConversationInfo } from './SmsConversationInfo';
import type { WhatsAppConversationInfo } from './WhatsAppConversationInfo';

export const ConversationHistoryMetadataCommonModel: core.serialization.Schema<
  ConversationHistoryMetadataCommonModel.Raw,
  ElevenLabs.ConversationHistoryMetadataCommonModel
> = conversationHistoryMetadataCommonModelResponse;

export declare namespace ConversationHistoryMetadataCommonModel {
  export interface Raw {
    start_time_unix_secs: number;
    accepted_time_unix_secs?: number | null;
    call_duration_secs: number;
    queue_wait_secs?: number | null;
    cost?: number | null;
    deletion_settings?: ConversationDeletionSettings.Raw | null;
    feedback?: ConversationHistoryFeedbackCommonModel.Raw | null;
    authorization_method?: AuthorizationMethod.Raw | null;
    charging?: ConversationChargingCommonModel.Raw | null;
    phone_call?: ConversationHistoryMetadataCommonModelPhoneCall.Raw | null;
    batch_call?: ConversationHistoryBatchCallModel.Raw | null;
    campaign?: BatchCallingCampaignInformation.Raw | null;
    termination_reason?: string | null;
    error?: ConversationHistoryErrorCommonModel.Raw | null;
    warnings?: string[] | null;
    main_language?: string | null;
    rag_usage?: ConversationHistoryRagUsageCommonModel.Raw | null;
    text_only?: boolean | null;
    features_usage?: FeaturesUsageCommonModel.Raw | null;
    eleven_assistant?: ConversationHistoryElevenAssistantCommonModel.Raw | null;
    initiator_id?: string | null;
    conversation_initiation_source?: ConversationInitiationSource.Raw | null;
    conversation_initiation_source_version?: string | null;
    timezone?: string | null;
    async_metadata?: AsyncConversationMetadata.Raw | null;
    whatsapp?: WhatsAppConversationInfo.Raw | null;
    sms?: SmsConversationInfo.Raw | null;
    agent_created_from?: AgentDefinitionSource.Raw | null;
    agent_last_updated_from?: AgentDefinitionSource.Raw | null;
    voice_rewards?: ConversationVoiceRewardModel.Raw[] | null;
    post_call_webhooks?: Record<string, PostCallWebhookDelivery.Raw> | null;
    cost_fiat?: number | null;
  }
}
