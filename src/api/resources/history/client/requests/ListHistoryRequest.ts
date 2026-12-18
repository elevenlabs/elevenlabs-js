import {
  ListHistoryRequestSortDirection,
  listHistoryRequestSortDirection,
} from '../../types/ListHistoryRequestSortDirection';
import {
  ListHistoryRequestSource,
  listHistoryRequestSource,
} from '../../types/ListHistoryRequestSource';
import {
  ListHistoryRequestSourcesItem,
  listHistoryRequestSourcesItem,
} from '../../types/ListHistoryRequestSourcesItem';

export interface ListHistoryRequest {
  /** How many history items to return at maximum. Can not exceed 1000, defaults to 100. */
  pageSize?: number;
  /** After which ID to start fetching, use this parameter to paginate across a large collection of history items. In case this parameter is not provided history items will be fetched starting from the most recently created one ordered descending by their creation date. */
  startAfterHistoryItemId?: string;
  /** ID of the voice to be filtered for. You can use the [Get voices](/docs/api-reference/voices/search) endpoint list all the available voices. */
  voiceId?: string;
  /** Search term used for filtering history items. If provided, source becomes required. */
  modelId?: string;
  /** Unix timestamp to filter history items before this date (exclusive). */
  dateBeforeUnix?: number;
  /** Unix timestamp to filter history items after this date (inclusive). */
  dateAfterUnix?: number;
  /** Sort direction for the results. */
  sortDirection?: ListHistoryRequestSortDirection;
  /** search term used for filtering */
  search?: string;
  /** Source of the generated history item */
  source?: ListHistoryRequestSource;
  /** Sources of the generated history items, matching any of them. Cannot be combined with source. */
  sources?: ListHistoryRequestSourcesItem | ListHistoryRequestSourcesItem[];
}
