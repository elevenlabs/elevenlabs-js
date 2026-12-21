import { ListImageRequestStatus, listImageRequestStatus } from '../../types/ListImageRequestStatus';

export interface ListImageRequest {
  /** Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page. */
  cursor?: string;
  /** How many generations to return per page. */
  pageSize?: number;
  /** Only return generations with this lifecycle status. */
  status?: ListImageRequestStatus;
  /** Only return generations of this model. */
  modelId?: string;
}
