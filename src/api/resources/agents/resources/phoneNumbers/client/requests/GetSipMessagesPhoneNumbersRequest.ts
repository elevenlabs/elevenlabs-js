export interface GetSipMessagesPhoneNumbersRequest {
  pageSize?: number;
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
}
