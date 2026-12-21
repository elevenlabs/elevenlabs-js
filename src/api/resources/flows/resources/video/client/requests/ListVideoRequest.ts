import { ListVideoRequestStatus, listVideoRequestStatus } from '../../types/ListVideoRequestStatus';

export interface ListVideoRequest {
  /** Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page. */
  cursor?: string;
  /** How many generations to return per page. */
  pageSize?: number;
  /** Only return generations with this lifecycle status. */
  status?: ListVideoRequestStatus;
  /** Only return generations of this model. */
  modelId?: string;
}
