export interface ListCrawlJobsRequest {
  /** Ids of additional crawl jobs to retrieve */
  includeJobIds?: string | string[];
  /** How many documents to return at maximum. Can not exceed 100, defaults to 30. */
  pageSize?: number;
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
}
