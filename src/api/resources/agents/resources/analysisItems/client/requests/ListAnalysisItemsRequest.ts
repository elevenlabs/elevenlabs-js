import { AnalysisItemKind, analysisItemKind } from '../../../../../../types/AnalysisItemKind';
import { SortDirection, sortDirection } from '../../../../../../types/SortDirection';

export interface ListAnalysisItemsRequest {
  /** If specified, only analysis items whose names start with this string are returned, ordered by relevance rather than sort_direction. */
  search?: string;
  /** How many documents to return at maximum. Can not exceed 100, defaults to 30. */
  pageSize?: number;
  /** If specified, only analysis items of this kind are returned. */
  kind?: AnalysisItemKind;
  /** If specified, only analysis items with these IDs are returned. */
  analysisItemIds?: string | string[];
  /** Filter by creator user ID. Use '@me' to refer to the authenticated user. */
  createdByUserId?: string;
  /** The direction to sort the results */
  sortDirection?: SortDirection;
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
}
