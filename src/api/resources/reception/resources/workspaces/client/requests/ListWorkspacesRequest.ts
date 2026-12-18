import {
  ResellerWorkspaceSort,
  resellerWorkspaceSort,
} from '../../../../../../types/ResellerWorkspaceSort';

export interface ListWorkspacesRequest {
  /** Pagination cursor from previous response */
  cursor?: string;
  /** Number of workspaces per page */
  pageSize?: number;
  /** Case-insensitive substring of the business name */
  search?: string;
  /** Order of the workspaces, newest first by default */
  sort?: ResellerWorkspaceSort;
}
