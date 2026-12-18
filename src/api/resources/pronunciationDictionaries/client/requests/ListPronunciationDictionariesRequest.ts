import {
  ListPronunciationDictionariesRequestSort,
  listPronunciationDictionariesRequestSort,
} from '../../types/ListPronunciationDictionariesRequestSort';

export interface ListPronunciationDictionariesRequest {
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
  /** How many pronunciation dictionaries to return at maximum. Can not exceed 100, defaults to 30. */
  pageSize?: number;
  /** Which field to sort by, one of 'created_at_unix' or 'name'. */
  sort?: ListPronunciationDictionariesRequestSort;
  /** Which direction to sort the voices in. 'ascending' or 'descending'. */
  sortDirection?: string;
  /** Whether to include archived pronunciation dictionaries in the response. */
  includeArchived?: boolean;
}
