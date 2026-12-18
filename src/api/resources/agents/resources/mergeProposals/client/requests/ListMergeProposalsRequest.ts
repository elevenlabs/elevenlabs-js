import {
  MergeProposalStatus,
  mergeProposalStatus,
} from '../../../../../../types/MergeProposalStatus';

export interface ListMergeProposalsRequest {
  /** Only return proposals with this status. */
  status?: MergeProposalStatus;
  /** Only return proposals with this source branch. */
  sourceBranchId?: string;
  /** Only return proposals with this target branch. */
  targetBranchId?: string;
  /** Case-insensitive substring match over title and description. */
  search?: string;
  /** How many results at most should be returned */
  pageSize?: number;
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
}
