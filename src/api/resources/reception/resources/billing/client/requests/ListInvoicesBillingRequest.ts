export interface ListInvoicesBillingRequest {
  /** Pagination cursor from previous response */
  cursor?: string;
  /** Number of invoices per page */
  pageSize?: number;
}
