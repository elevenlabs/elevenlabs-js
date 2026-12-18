import {
  ListDubbingRequestDubbingStatus,
  listDubbingRequestDubbingStatus,
} from '../../types/ListDubbingRequestDubbingStatus';
import {
  ListDubbingRequestDubbingStatusesItem,
  listDubbingRequestDubbingStatusesItem,
} from '../../types/ListDubbingRequestDubbingStatusesItem';
import {
  ListDubbingRequestDubbingModelsItem,
  listDubbingRequestDubbingModelsItem,
} from '../../types/ListDubbingRequestDubbingModelsItem';
import {
  ListDubbingRequestCreationSourcesItem,
  listDubbingRequestCreationSourcesItem,
} from '../../types/ListDubbingRequestCreationSourcesItem';
import {
  ListDubbingRequestFilterByCreator,
  listDubbingRequestFilterByCreator,
} from '../../types/ListDubbingRequestFilterByCreator';
import {
  ListDubbingRequestOrderBy,
  listDubbingRequestOrderBy,
} from '../../types/ListDubbingRequestOrderBy';
import {
  ListDubbingRequestOrderDirection,
  listDubbingRequestOrderDirection,
} from '../../types/ListDubbingRequestOrderDirection';

export interface ListDubbingRequest {
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
  /** How many dubs to return at maximum. Can not exceed 200, defaults to 100. */
  pageSize?: number;
  /** What state the dub is currently in. */
  dubbingStatus?: ListDubbingRequestDubbingStatus;
  /** Filter by dubbing status. */
  dubbingStatuses?: ListDubbingRequestDubbingStatusesItem | ListDubbingRequestDubbingStatusesItem[];
  /** Filter by dubbing model generation. */
  dubbingModels?: ListDubbingRequestDubbingModelsItem | ListDubbingRequestDubbingModelsItem[];
  /** Filter by target language code. */
  targetLanguageCodes?: string | string[];
  /** Filter by dubbing creation source. */
  creationSources?: ListDubbingRequestCreationSourcesItem | ListDubbingRequestCreationSourcesItem[];
  /** Filters who created the resources being listed, whether it was the user running the request or someone else that shared the resource with them. */
  filterByCreator?: ListDubbingRequestFilterByCreator;
  /** The field to use for ordering results from this query. */
  orderBy?: ListDubbingRequestOrderBy;
  /** The order direction to use for results from this query. */
  orderDirection?: ListDubbingRequestOrderDirection;
}
