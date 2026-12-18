export interface ListSecretsRequest {
  /** How many documents to return at maximum. Can not exceed 100. If not provided, returns all secrets. */
  pageSize?: number;
  /** Maximum number of dependent resources (tools, agents, phone numbers) to return per secret. Can not exceed 100. */
  dependencyLimit?: number;
  /** If specified, returns only secrets whose names start with this string. */
  search?: string;
  /** Whether to return the resources that use each secret. If false, used_by is empty and the list returns much faster for workspaces with many secrets. */
  includeDependencies?: boolean;
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
}
