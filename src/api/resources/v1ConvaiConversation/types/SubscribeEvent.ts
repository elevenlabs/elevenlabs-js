import * as core from '../../../../core';
import {
  ConversationInitiationMetadata,
  conversationInitiationMetadata,
} from '../../../types/ConversationInitiationMetadata';
import { AgentResponseComplete, agentResponseComplete } from '../../../types/AgentResponseComplete';
import { ContextUsage, contextUsage } from '../../../types/ContextUsage';
import { AgentSpeaker, agentSpeaker } from '../../../types/AgentSpeaker';
import { McpToolCall, mcpToolCall } from '../../../types/McpToolCall';
import { ClientError, clientError } from '../../../types/ClientError';
import { GuardrailTriggered, guardrailTriggered } from '../../../types/GuardrailTriggered';
import {
  ConversationUserTranscript,
  conversationUserTranscript,
} from '../../../types/ConversationUserTranscript';
import {
  ConversationAgentResponse,
  conversationAgentResponse,
} from '../../../types/ConversationAgentResponse';
import { QueueStatus, queueStatus } from '../../../types/QueueStatus';
import {
  AgentResponseCorrection,
  agentResponseCorrection,
} from '../../../types/AgentResponseCorrection';
import { AgentResponseMetadata, agentResponseMetadata } from '../../../types/AgentResponseMetadata';
import { AudioResponse, audioResponse } from '../../../types/AudioResponse';
import { Interruption, interruption } from '../../../types/Interruption';
import { VadScore, vadScore } from '../../../types/VadScore';
import { AgentChatResponsePart, agentChatResponsePart } from '../../../types/AgentChatResponsePart';
import { ClientToolCall, clientToolCall } from '../../../types/ClientToolCall';
import { AgentToolResponse, agentToolResponse } from '../../../types/AgentToolResponse';
import {
  AgentToolResponseFullPayload,
  agentToolResponseFullPayload,
} from '../../../types/AgentToolResponseFullPayload';
import { AgentToolRequest, agentToolRequest } from '../../../types/AgentToolRequest';
import { ConversationPing, conversationPing } from '../../../types/ConversationPing';
import { McpConnectionStatus, mcpConnectionStatus } from '../../../types/McpConnectionStatus';

export type SubscribeEvent =
  | ConversationInitiationMetadata
  | AgentResponseComplete
  | ContextUsage
  | AgentSpeaker
  | McpToolCall
  | ClientError
  | GuardrailTriggered
  | ConversationUserTranscript
  | ConversationAgentResponse
  | QueueStatus
  | AgentResponseCorrection
  | AgentResponseMetadata
  | AudioResponse
  | Interruption
  | VadScore
  | AgentChatResponsePart
  | ClientToolCall
  | AgentToolResponse
  | AgentToolResponseFullPayload
  | AgentToolRequest
  | ConversationPing
  | McpConnectionStatus;

export const subscribeEvent: core.serialization.Schema<any, SubscribeEvent> =
  core.serialization.undiscriminatedUnion([
    core.serialization.lazy(() => conversationInitiationMetadata),
    core.serialization.lazy(() => agentResponseComplete),
    core.serialization.lazy(() => contextUsage),
    core.serialization.lazy(() => agentSpeaker),
    core.serialization.lazy(() => mcpToolCall),
    core.serialization.lazy(() => clientError),
    core.serialization.lazy(() => guardrailTriggered),
    core.serialization.lazy(() => conversationUserTranscript),
    core.serialization.lazy(() => conversationAgentResponse),
    core.serialization.lazy(() => queueStatus),
    core.serialization.lazy(() => agentResponseCorrection),
    core.serialization.lazy(() => agentResponseMetadata),
    core.serialization.lazy(() => audioResponse),
    core.serialization.lazy(() => interruption),
    core.serialization.lazy(() => vadScore),
    core.serialization.lazy(() => agentChatResponsePart),
    core.serialization.lazy(() => clientToolCall),
    core.serialization.lazy(() => agentToolResponse),
    core.serialization.lazy(() => agentToolResponseFullPayload),
    core.serialization.lazy(() => agentToolRequest),
    core.serialization.lazy(() => conversationPing),
    core.serialization.lazy(() => mcpConnectionStatus),
  ]);
export const subscribeEventResponse = subscribeEvent;
export const subscribeEventRequest = subscribeEvent;
