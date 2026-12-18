import * as core from '../../../../../../core';
import {
  SendConversationMessageRequestInputItem,
  sendConversationMessageRequestInputItem,
} from './SendConversationMessageRequestInputItem';

export interface SendConversationMessageRequest {
  /** Either one `user_message`, which starts a new turn, or `client_tool_result` items, which answer the `required_actions` of the waiting turn and continue it. Calls that they leave out stay pending. Client tools wait with no timeout. While calls are pending, a `user_message` is rejected. A `user_message` can come with `contextual_update` items, at most one per `context_id`. `client_tool_result` items that answer every pending call can come with `end` updates. */
  input: SendConversationMessageRequestInputItem[];
  /** If true, return a 202 handle after the turn is admitted instead of waiting for generation to finish. */
  background?: boolean;
}
/**
 * zurg schema for the SendConversationMessageRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sendConversationMessageRequest: core.serialization.Schema<
  any,
  SendConversationMessageRequest
> = core.serialization.object({
  input: core.serialization.list(
    core.serialization.lazy(() => sendConversationMessageRequestInputItem),
  ),
  background: core.serialization.boolean().optional(),
});
export const sendConversationMessageRequestResponse = sendConversationMessageRequest;
export const sendConversationMessageRequestRequest = sendConversationMessageRequest;
