export interface ListBatchCallsRequest {
  limit?: number;
  lastDoc?: string;
  /** Filter batch calls to a single agent. */
  agentId?: string;
}
