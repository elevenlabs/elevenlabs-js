export interface ListConversationsRequest {
  /** The customer workspace a reseller's API key acts on. */
  xiWorkspaceId: string;
  /** Only this receptionist's conversations */
  agentId?: string;
  /** Pagination cursor from previous response */
  cursor?: string;
  /** Number of conversations per page */
  pageSize?: number;
  /** Only conversations that started after this Unix time */
  callStartAfterUnix?: number;
  /** Only conversations that started before this Unix time */
  callStartBeforeUnix?: number;
}
