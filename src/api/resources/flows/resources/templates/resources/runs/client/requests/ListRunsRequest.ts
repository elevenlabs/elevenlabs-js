export interface ListRunsRequest {
  /** Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page. */
  cursor?: string;
  /** How many runs to return per page. */
  pageSize?: number;
  /** Only return runs of this template version id. */
  versionId?: string;
}
