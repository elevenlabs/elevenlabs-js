import { ToolTypeFilter, toolTypeFilter } from '../../../../../../types/ToolTypeFilter';
import { SortDirection, sortDirection } from '../../../../../../types/SortDirection';
import { ToolSortBy, toolSortBy } from '../../../../../../types/ToolSortBy';

export interface ListToolsRequest {
  /** If specified, the endpoint returns only tools whose names start with this string. */
  search?: string;
  /** How many documents to return at maximum. Can not exceed 100, defaults to 30. */
  pageSize?: number;
  /** If set to true, the endpoint will return only tools owned by you (and not shared from somebody else). Deprecated: use created_by_user_id instead. */
  showOnlyOwnedDocuments?: boolean;
  /** Filter tools by creator user ID. When set, only tools created by this user are returned. Takes precedence over show_only_owned_documents. Use '@me' to refer to the authenticated user. */
  createdByUserId?: string;
  /** If present, the endpoint will return only tools of the given types. */
  types?: ToolTypeFilter | ToolTypeFilter[];
  /** The direction to sort the results */
  sortDirection?: SortDirection;
  /** The field to sort the results by */
  sortBy?: ToolSortBy;
  /** Filter to tools referenced by this agent's main branch: tools attached to the agent, tools on authored workflow nodes, and tools referenced by procedures. */
  usedByAgentId?: string;
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
}
