export interface GetSummaryConversationsRequest {
  /** Maximum number of chat message turns to include inline. When the conversation has more than this, the messages are omitted and messages_omitted is set. */
  maxMessages?: number;
}
