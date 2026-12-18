export interface ReassignPhoneRequest {
  /** The customer workspace a reseller's API key acts on. */
  xiWorkspaceId: string;
  /** The receptionist that answers calls to the number from now on. */
  customerFacingAgentId: string;
}
