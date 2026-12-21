export interface GetDependentAgentsToolsRequest {
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
  /** How many documents to return at maximum. Can not exceed 100, defaults to 30. */
  pageSize?: number;
  /** Whether to also return the branches that reference this tool. Set this to false for a faster response if you only need the agents. */
  includeBranches?: boolean;
}
