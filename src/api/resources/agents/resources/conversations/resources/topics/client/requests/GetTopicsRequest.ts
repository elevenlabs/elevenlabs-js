import { TopicSortBy, topicSortBy } from '../../../../../../../../types/TopicSortBy';
import { SortDirection, sortDirection } from '../../../../../../../../types/SortDirection';

export interface GetTopicsRequest {
  /** Number of top-level topic groups to return. */
  pageSize?: number;
  /** Column to rank topics by. Use conversations for volume, sentiment with sort_direction=asc for the most negative topics, and frustration with sort_direction=desc for the most frustrated ones. Topics with no score are always ranked last. */
  sortBy?: TopicSortBy;
  /** Direction to sort topics. */
  sortDirection?: SortDirection;
  /** Start of the window to view topics for. When set with to_unix_secs, the completed daily topic-discovery runs in the range are aggregated together, so the window scopes the metrics as well as the topic set. Floored to the start of its UTC day because runs cover whole UTC days; aggregated_run_count reports how many runs were summed. Omit both bounds to get the single latest run. */
  fromUnixSecs?: number;
  /** End of the window to view topics for. */
  toUnixSecs?: number;
  /** Include the per-criteria evaluation breakdown on each topic's metrics. Pass false to drop it: it dominates the payload and the weighted success_rate is returned either way. */
  includeEvaluationCriteria?: boolean;
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
}
