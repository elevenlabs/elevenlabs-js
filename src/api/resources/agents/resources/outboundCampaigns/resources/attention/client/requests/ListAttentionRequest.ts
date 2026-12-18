export interface ListAttentionRequest {
  /** Only this campaign's items. */
  campaignId?: string;
  /** Include items that are already resolved. */
  includeResolved?: boolean;
  /** How many items to return at most. */
  pageSize?: number;
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
}
