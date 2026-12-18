export interface PreviewRebaseBranchesRequest {
  /** The ID of the branch to pull changes from. Defaults to the agent's main branch. */
  sourceBranchId?: string;
  /** Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements. */
  includeProcedureGeneratedWorkflowElements?: boolean;
}
