import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  publishEventRequest,
  publishEventResponse,
} from '../../../../api/resources/v1ConvaiConversation/types/PublishEvent';
import type { ClientToolResult } from '../../../types/ClientToolResult';
import type { ContextualUpdate } from '../../../types/ContextualUpdate';
import type { ConversationInitiationClientData } from '../../../types/ConversationInitiationClientData';
import type { ConversationPong } from '../../../types/ConversationPong';
import type { Feedback } from '../../../types/Feedback';
import type { McpToolApprovalResult } from '../../../types/McpToolApprovalResult';
import type { MultimodalMessage } from '../../../types/MultimodalMessage';
import type { UserActivity } from '../../../types/UserActivity';
import type { UserAudioChunk } from '../../../types/UserAudioChunk';
import type { UserMessage } from '../../../types/UserMessage';

export const PublishEvent: core.serialization.Schema<
  PublishEvent.Raw,
  ElevenLabs.agents.PublishEvent
> = publishEventResponse;

export declare namespace PublishEvent {
  export type Raw =
    | UserAudioChunk.Raw
    | Feedback.Raw
    | UserMessage.Raw
    | UserActivity.Raw
    | MultimodalMessage.Raw
    | ConversationPong.Raw
    | ClientToolResult.Raw
    | McpToolApprovalResult.Raw
    | ContextualUpdate.Raw
    | ConversationInitiationClientData.Raw;
}
