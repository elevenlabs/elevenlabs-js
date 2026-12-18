export interface ListTagsRequest {
  /** Only return ticket tags with these IDs. */
  ids?: string | string[];
  /** Whether to include archived ticket tags. */
  includeArchived?: boolean;
  /** Number of ticket tags to return. */
  pageSize?: number;
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
}
