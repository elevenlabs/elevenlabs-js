export interface ExportBatchCallsRequest {
  /** Only export the first N recipients; used to preview the columns. Omit to export every recipient. */
  limit?: number;
}
