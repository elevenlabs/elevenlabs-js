export interface BodySmbCancelTeamInvite {
  /** The customer workspace a reseller's API key acts on. */
  xiWorkspaceId: string;
  /** Email address the pending invite was sent to. */
  email: string;
}
