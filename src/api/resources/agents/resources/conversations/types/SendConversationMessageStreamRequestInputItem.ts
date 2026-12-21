import * as core from '../../../../../../core';
import {
  UserMessageInputItem as _UserMessageInputItem,
  userMessageInputItem,
} from '../../../../../types/UserMessageInputItem';
import {
  ClientToolResultItem as _ClientToolResultItem,
  clientToolResultItem,
} from '../../../../../types/ClientToolResultItem';
import {
  ContextualUpdateInputItem as _ContextualUpdateInputItem,
  contextualUpdateInputItem,
} from '../../../../../types/ContextualUpdateInputItem';

export type SendConversationMessageStreamRequestInputItem =
  | SendConversationMessageStreamRequestInputItem.UserMessage
  | SendConversationMessageStreamRequestInputItem.ClientToolResult
  | SendConversationMessageStreamRequestInputItem.ContextualUpdate;

export namespace SendConversationMessageStreamRequestInputItem {
  export interface UserMessage extends _UserMessageInputItem {
    type: 'user_message';
  }
  export interface ClientToolResult extends _ClientToolResultItem {
    type: 'client_tool_result';
  }
  export interface ContextualUpdate extends _ContextualUpdateInputItem {
    type: 'contextual_update';
  }
}

export const sendConversationMessageStreamRequestInputItem: core.serialization.Schema<
  any,
  SendConversationMessageStreamRequestInputItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  user_message: core.serialization.lazyObject(
    () => userMessageInputItem as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  client_tool_result: core.serialization.lazyObject(
    () => clientToolResultItem as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  contextual_update: core.serialization.lazyObject(
    () => contextualUpdateInputItem as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const sendConversationMessageStreamRequestInputItemResponse =
  sendConversationMessageStreamRequestInputItem;
export const sendConversationMessageStreamRequestInputItemRequest =
  sendConversationMessageStreamRequestInputItem;
