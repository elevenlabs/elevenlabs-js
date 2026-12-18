import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  sendConversationMessageRequestInputItemRequest,
  sendConversationMessageRequestInputItemResponse,
} from '../../../../../../api/resources/agents/resources/conversations/types/SendConversationMessageRequestInputItem';
import type { ClientToolResultItem as _ClientToolResultItem } from '../../../../../types/ClientToolResultItem';
import type { ContextualUpdateInputItem as _ContextualUpdateInputItem } from '../../../../../types/ContextualUpdateInputItem';
import type { UserMessageInputItem as _UserMessageInputItem } from '../../../../../types/UserMessageInputItem';

export const SendConversationMessageRequestInputItem: core.serialization.Schema<
  SendConversationMessageRequestInputItem.Raw,
  ElevenLabs.agents.conversations.SendConversationMessageRequestInputItem
> = sendConversationMessageRequestInputItemResponse;

export declare namespace SendConversationMessageRequestInputItem {
  export type Raw =
    | SendConversationMessageRequestInputItem.UserMessage
    | SendConversationMessageRequestInputItem.ClientToolResult
    | SendConversationMessageRequestInputItem.ContextualUpdate;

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
