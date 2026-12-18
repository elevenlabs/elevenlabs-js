export interface GetWebrtcTokenConversationsRequest {
  /** Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource. */
  agentId: string;
  /** Optional custom participant name. If not provided, user ID will be used */
  participantName?: string;
  /** The ID of the branch to use */
  branchId?: string;
  /** The ID of the version to use */
  versionId?: string;
  /** The environment to use for resolving environment variables (e.g. 'production', 'staging'). Defaults to 'production'. */
  environment?: string;
  /** Whether to enable debug events. Only available for users with editor access to the agent. */
  debugEventsRequest?: boolean;
}
