import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  sendConversationMessageStreamRequestInputItemRequest,
  sendConversationMessageStreamRequestInputItemResponse,
} from '../../../../../../api/resources/agents/resources/conversations/types/SendConversationMessageStreamRequestInputItem';
import type { ClientToolResultItem as _ClientToolResultItem } from '../../../../../types/ClientToolResultItem';
import type { ContextualUpdateInputItem as _ContextualUpdateInputItem } from '../../../../../types/ContextualUpdateInputItem';
import type { UserMessageInputItem as _UserMessageInputItem } from '../../../../../types/UserMessageInputItem';

export const SendConversationMessageStreamRequestInputItem: core.serialization.Schema<
  SendConversationMessageStreamRequestInputItem.Raw,
  ElevenLabs.agents.conversations.SendConversationMessageStreamRequestInputItem
> = sendConversationMessageStreamRequestInputItemResponse;

export declare namespace SendConversationMessageStreamRequestInputItem {
  export type Raw =
    | SendConversationMessageStreamRequestInputItem.UserMessage
    | SendConversationMessageStreamRequestInputItem.ClientToolResult
    | SendConversationMessageStreamRequestInputItem.ContextualUpdate;

  export interface UserMessage extends _UserMessageInputItem.Raw {
    type: 'user_message';
  }
  export interface ClientToolResult extends _ClientToolResultItem.Raw {
    type: 'client_tool_result';
  }
  export interface ContextualUpdate extends _ContextualUpdateInputItem.Raw {
    type: 'contextual_update';
  }
}
