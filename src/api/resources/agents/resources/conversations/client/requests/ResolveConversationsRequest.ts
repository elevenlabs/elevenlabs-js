export interface ResolveConversationsRequest {
  /** Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource. */
  agentId: string;
  /** A Slack message URL or a Zendesk ticket URL. */
  reference: string;
}
