export interface GetAgentsRequest {
  /** The ID of the agent version to use */
  versionId?: string;
  /** The ID of the branch to use */
  branchId?: string;
  /** Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements. */
  includeProcedureGeneratedWorkflowElements?: boolean;
}
