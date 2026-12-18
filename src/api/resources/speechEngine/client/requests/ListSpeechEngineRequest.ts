import { SortDirection, sortDirection } from '../../../../types/SortDirection';
import { AgentSortBy, agentSortBy } from '../../../../types/AgentSortBy';

export interface ListSpeechEngineRequest {
  /** How many Speech Engines to return at maximum. Can not exceed 100, defaults to 30. */
  pageSize?: number;
  /** Search term to filter Speech Engines by name */
  search?: string;
  /** The direction to sort the results */
  sortDirection?: SortDirection;
  /** The field to sort the results by */
  sortBy?: AgentSortBy;
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
}
