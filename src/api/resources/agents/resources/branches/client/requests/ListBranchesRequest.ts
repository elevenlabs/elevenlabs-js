export interface ListBranchesRequest {
  /** Whether archived branches should be included */
  includeArchived?: boolean;
  /** How many results at most should be returned */
  limit?: number;
  /** Page number, starting at 1. Each page holds up to `limit` branches, and `meta.total` in the response is the number of branches across all pages. */
  page?: number;
  /** Whether to compute how far each branch has diverged from its base branch: the branch it was created from, or the branch it is kept in sync with while `auto_rebase` is on (commits_ahead/commits_behind). This walks the version DAG of every branch, so it is slow on agents with long histories and is off by default, leaving those fields null. */
  includeCommitStatus?: boolean;
}
