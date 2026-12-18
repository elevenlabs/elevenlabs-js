export interface ListRequestersRequest {
  /** Only return requesters with these IDs. */
  ids?: string | string[];
  /** Number of requesters to return. */
  pageSize?: number;
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
}
