export interface ListUsageRequest {
  /** Start of the usage window, inclusive */
  startUnix: number;
  /** End of the usage window, exclusive */
  endUnix: number;
  /** Pagination cursor from previous response */
  cursor?: string;
  /** Number of workspaces per page */
  pageSize?: number;
}
