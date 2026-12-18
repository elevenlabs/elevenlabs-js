export interface ReceptionAdjustProductStockRequest {
  /** The customer workspace a reseller's API key acts on. */
  xiWorkspaceId: string;
  /** Location whose count changes. */
  locationId: string;
  /** Signed change to apply to on-hand. Prefer this over an absolute write whenever the intent is 'a few more/fewer'. */
  delta: number;
}
