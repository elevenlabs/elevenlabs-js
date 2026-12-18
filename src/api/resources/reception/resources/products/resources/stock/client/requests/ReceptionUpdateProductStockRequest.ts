export interface ReceptionUpdateProductStockRequest {
  /** The customer workspace a reseller's API key acts on. */
  xiWorkspaceId: string;
  /** Location whose count is set. */
  locationId: string;
  /** The new on-hand quantity. */
  onHand: number;
  /** On-hand value the caller last saw. The write is rejected with a 409 if it no longer matches, so a sale made while the caller was editing is never overwritten. */
  expectedOnHand: number;
}
