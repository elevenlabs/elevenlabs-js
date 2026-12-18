import { TestType, testType } from '../../../../../../types/TestType';
import {
  ListTestsRequestSortMode,
  listTestsRequestSortMode,
} from '../../types/ListTestsRequestSortMode';
import { TestSharingMode, testSharingMode } from '../../../../../../types/TestSharingMode';

export interface ListTestsRequest {
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
  /** How many Tests to return at maximum. Can not exceed 100, defaults to 30. */
  pageSize?: number;
  /** Search query to filter tests and folders by name. */
  search?: string;
  /** Filter by parent folder ID. Use 'root' to get items in the root folder. */
  parentFolderId?: string;
  /** If present, the endpoint will return only tests/folders of the given types. */
  types?: TestType | TestType[];
  /** Deprecated. Use the `types` query param and include `folder` instead. */
  includeFolders?: boolean;
  /** Sort mode for listing tests. Use 'folders_first' to place folders before tests. */
  sortMode?: ListTestsRequestSortMode;
  /** Filter test visibility. Use `shared_with_me` to return only tests/folders shared with the current user that they did not create. */
  sharingMode?: TestSharingMode;
  /** Filter tests and folders by creator user ID. Use '@me' to refer to the authenticated user. */
  createdByUserId?: string;
}
