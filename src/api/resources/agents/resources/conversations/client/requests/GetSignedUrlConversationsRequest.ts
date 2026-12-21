export interface GetSignedUrlConversationsRequest {
  /** Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource. */
  agentId: string;
  /** Whether to include a conversation_id with the response. If included, the conversation_signature cannot be used again. */
  includeConversationId?: boolean;
  /** The ID of the branch to use */
  branchId?: string;
  /** The ID of the version to use */
  versionId?: string;
  /** The environment to use for resolving environment variables (e.g. 'production', 'staging'). Defaults to 'production'. */
  environment?: string;
  /** Whether to enable debug events. Only available for users with editor access to the agent. */
  debugEventsRequest?: boolean;
}
