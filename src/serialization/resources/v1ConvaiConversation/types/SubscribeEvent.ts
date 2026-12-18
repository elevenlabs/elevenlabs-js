import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  subscribeEventRequest,
  subscribeEventResponse,
} from '../../../../api/resources/v1ConvaiConversation/types/SubscribeEvent';
import type { AgentChatResponsePart } from '../../../types/AgentChatResponsePart';
import type { AgentResponseComplete } from '../../../types/AgentResponseComplete';
import type { AgentResponseCorrection } from '../../../types/AgentResponseCorrection';
import type { AgentResponseMetadata } from '../../../types/AgentResponseMetadata';
import type { AgentSpeaker } from '../../../types/AgentSpeaker';
import type { AgentToolRequest } from '../../../types/AgentToolRequest';
import type { AgentToolResponse } from '../../../types/AgentToolResponse';
import type { AgentToolResponseFullPayload } from '../../../types/AgentToolResponseFullPayload';
import type { AudioResponse } from '../../../types/AudioResponse';
import type { ClientError } from '../../../types/ClientError';
import type { ClientToolCall } from '../../../types/ClientToolCall';
import type { ContextUsage } from '../../../types/ContextUsage';
import type { ConversationAgentResponse } from '../../../types/ConversationAgentResponse';
import type { ConversationInitiationMetadata } from '../../../types/ConversationInitiationMetadata';
import type { ConversationPing } from '../../../types/ConversationPing';
import type { ConversationUserTranscript } from '../../../types/ConversationUserTranscript';
import type { GuardrailTriggered } from '../../../types/GuardrailTriggered';
import type { Interruption } from '../../../types/Interruption';
import type { McpConnectionStatus } from '../../../types/McpConnectionStatus';
import type { McpToolCall } from '../../../types/McpToolCall';
import type { QueueStatus } from '../../../types/QueueStatus';
import type { VadScore } from '../../../types/VadScore';

export const SubscribeEvent: core.serialization.Schema<
  SubscribeEvent.Raw,
  ElevenLabs.agents.SubscribeEvent
> = subscribeEventResponse;

export declare namespace SubscribeEvent {
  export type Raw =
    | ConversationInitiationMetadata.Raw
    | AgentResponseComplete.Raw
    | ContextUsage.Raw
    | AgentSpeaker.Raw
    | McpToolCall.Raw
    | ClientError.Raw
    | GuardrailTriggered.Raw
    | ConversationUserTranscript.Raw
    | ConversationAgentResponse.Raw
    | QueueStatus.Raw
    | AgentResponseCorrection.Raw
    | AgentResponseMetadata.Raw
    | AudioResponse.Raw
    | Interruption.Raw
    | VadScore.Raw
    | AgentChatResponsePart.Raw
    | ClientToolCall.Raw
    | AgentToolResponse.Raw
    | AgentToolResponseFullPayload.Raw
    | AgentToolRequest.Raw
    | ConversationPing.Raw
    | McpConnectionStatus.Raw;
}
