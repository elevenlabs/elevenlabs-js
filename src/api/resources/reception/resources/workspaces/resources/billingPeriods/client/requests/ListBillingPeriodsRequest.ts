export interface ListBillingPeriodsRequest {
  /** The latest N closed periods per workspace. Give this or `ended_after_unix` */
  periods?: number;
  /** Closed periods that ended at or after this time, at most 366 days ago. Give this or `periods` */
  endedAfterUnix?: number;
  /** Pagination cursor from previous response */
  cursor?: string;
  /** Number of workspaces per page */
  pageSize?: number;
}
