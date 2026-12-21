export interface GetExecutionsRequest {
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
  /** How many documents to return at maximum. Can not exceed 100, defaults to 30. */
  pageSize?: number;
  /** Filter by error status. If not provided, returns all executions. */
  isError?: boolean;
  /** Filter by agent ID. */
  agentId?: string;
  /** Filter by agent branch ID. */
  branchId?: string;
  /** Filter executions from this Unix timestamp (inclusive). */
  startTime?: number;
  /** Filter executions until this Unix timestamp (inclusive). */
  endTime?: number;
}
