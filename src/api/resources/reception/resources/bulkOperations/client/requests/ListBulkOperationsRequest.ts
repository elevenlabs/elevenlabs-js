export interface ListBulkOperationsRequest {
  /** Pagination cursor from previous response */
  cursor?: string;
  /** Number of bulk operations per page */
  pageSize?: number;
}
