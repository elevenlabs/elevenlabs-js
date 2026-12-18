export interface GetDependenciesSecretsRequest {
  /** How many dependency items to return per page. */
  pageSize?: number;
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
}
