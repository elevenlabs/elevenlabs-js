export interface SearchMessagesRequest {
  /** The search query text for semantic similarity matching */
  textQuery: string;
  /** Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource. */
  agentId?: string;
  /** Filter conversations by branch ID. */
  branchId?: string;
  /** Number of results per page. Max 50. */
  pageSize?: number;
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
}
