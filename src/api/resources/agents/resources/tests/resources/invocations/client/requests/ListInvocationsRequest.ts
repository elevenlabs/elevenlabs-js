export interface ListInvocationsRequest {
  /** Filter by agent ID */
  agentId?: string;
  /** Filter by branch ID */
  branchId?: string;
  /** Filter by test run creator user ID */
  createdByUserId?: string;
  /** Filter to invocations that include a run of this test id */
  testId?: string;
  /** Inclusive lower bound on created_at, in unix seconds */
  startTime?: number;
  /** Inclusive upper bound on created_at, in unix seconds */
  endTime?: number;
  /** Filter by the agent version the tests ran against */
  versionId?: string;
  /** How many Tests to return at maximum. Can not exceed 100, defaults to 30. */
  pageSize?: number;
  /** Search query to filter tests and folders by name. */
  search?: string;
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
}
