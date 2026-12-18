export interface ListConversationGroupsRealtimeRequest {
  /** How many conversation groups to return. Can not exceed 100. */
  pageSize?: number;
  /** If specified, only conversation groups whose title or description contains this string (case-insensitive) are returned. */
  search?: string;
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
}
