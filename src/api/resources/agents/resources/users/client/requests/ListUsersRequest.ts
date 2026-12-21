import { UsersSortBy, usersSortBy } from '../../../../../../types/UsersSortBy';
import { SortDirection, sortDirection } from '../../../../../../types/SortDirection';

export interface ListUsersRequest {
  /** Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource. */
  agentId?: string;
  /** Filter conversations by branch ID. */
  branchId?: string;
  /** Unix timestamp (in seconds) to filter conversations up to this start date. */
  callStartBeforeUnix?: number;
  /** Unix timestamp (in seconds) to filter conversations after to this start date. */
  callStartAfterUnix?: number;
  /** Search/filter by user ID (exact match). */
  search?: string;
  /** How many users to return at maximum. Defaults to 30. */
  pageSize?: number;
  /** The field to sort the results by. Defaults to last_contact_unix_secs. */
  sortBy?: UsersSortBy;
  /** The direction to sort the results */
  sortDirection?: SortDirection;
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
}
