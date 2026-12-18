export interface ListSlaPoliciesRequest {
  /** Whether to include archived SLA policies. */
  includeArchived?: boolean;
  /** Number of ticket SLA policies to return. */
  pageSize?: number;
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
}
