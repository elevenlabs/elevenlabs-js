import { SendConversationMessageStreamRequestInputItem } from '../resources/agents/resources/conversations/types/SendConversationMessageStreamRequestInputItem';

/**
 * Either one `user_message`, which starts a new turn, or `client_tool_result` items, which answer the `required_actions` of the waiting turn and continue it. Calls that they leave out stay pending. Client tools wait with no timeout. While calls are pending, a `user_message` is rejected. A `user_message` can come with `contextual_update` items, at most one per `context_id`. `client_tool_result` items that answer every pending call can come with `end` updates.
 */
export type SendConversationMessageStreamRequestInput =
  SendConversationMessageStreamRequestInputItem[];
