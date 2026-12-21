import * as core from '../../../../core';
import { UserAudioChunk, userAudioChunk } from '../../../types/UserAudioChunk';
import { Feedback, feedback } from '../../../types/Feedback';
import { UserMessage, userMessage } from '../../../types/UserMessage';
import { UserActivity, userActivity } from '../../../types/UserActivity';
import { MultimodalMessage, multimodalMessage } from '../../../types/MultimodalMessage';
import { ConversationPong, conversationPong } from '../../../types/ConversationPong';
import { ClientToolResult, clientToolResult } from '../../../types/ClientToolResult';
import { McpToolApprovalResult, mcpToolApprovalResult } from '../../../types/McpToolApprovalResult';
import { ContextualUpdate, contextualUpdate } from '../../../types/ContextualUpdate';
import {
  ConversationInitiationClientData,
  conversationInitiationClientData,
} from '../../../types/ConversationInitiationClientData';

export type PublishEvent =
  | UserAudioChunk
  | Feedback
  | UserMessage
  | UserActivity
  | MultimodalMessage
  | ConversationPong
  | ClientToolResult
  | McpToolApprovalResult
  | ContextualUpdate
  | ConversationInitiationClientData;

export const publishEvent: core.serialization.Schema<any, PublishEvent> =
  core.serialization.undiscriminatedUnion([
    core.serialization.lazy(() => userAudioChunk),
    core.serialization.lazy(() => feedback),
    core.serialization.lazy(() => userMessage),
    core.serialization.lazy(() => userActivity),
    core.serialization.lazy(() => multimodalMessage),
    core.serialization.lazy(() => conversationPong),
    core.serialization.lazy(() => clientToolResult),
    core.serialization.lazy(() => mcpToolApprovalResult),
    core.serialization.lazy(() => contextualUpdate),
    core.serialization.lazy(() => conversationInitiationClientData),
  ]);
export const publishEventResponse = publishEvent;
export const publishEventRequest = publishEvent;
