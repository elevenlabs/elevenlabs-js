export interface ListAssetsRequest {
  /** Number of assets to return. */
  pageSize?: number;
  /** Token from a previous response's `next_cursor`. Omit to fetch the first page. */
  cursor?: string;
  /** Optional free-text search filter over asset names. */
  search?: string;
}
