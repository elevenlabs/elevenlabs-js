import {
  ListProjectRequestSortDirection,
  listProjectRequestSortDirection,
} from '../../types/ListProjectRequestSortDirection';

export interface ListProjectRequest {
  /** Pass the `next_cursor` from a previous response to fetch the page after it. Omit for the first page. */
  cursor?: string;
  /** Number of projects per page. Clamped to between 1 and 100 rather than rejected, so a larger value returns a full page. */
  pageSize?: number;
  /** Filter to projects in this status: `queued`, `preparing`, `ready`, or `failed`. Omit to return every status. */
  status?: string;
  /** Sort by creation time; newest first by default. */
  sortDirection?: ListProjectRequestSortDirection;
}
