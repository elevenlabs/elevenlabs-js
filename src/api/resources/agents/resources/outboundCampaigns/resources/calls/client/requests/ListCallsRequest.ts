import { CallStatus, callStatus } from '../../../../../../../../types/CallStatus';
import { CallResult, callResult } from '../../../../../../../../types/CallResult';
import { ListCallsRequestStage, listCallsRequestStage } from '../../types/ListCallsRequestStage';

export interface ListCallsRequest {
  /** How many items to return at most. */
  pageSize?: number;
  /** Only this lead's calls. */
  leadId?: string;
  /** Only calls in this status. */
  status?: CallStatus;
  /** Only calls that ended in one of these results. */
  callResult?: CallResult | CallResult[];
  /** Only messages at this delivery stage. Message campaigns only. */
  stage?: ListCallsRequestStage;
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
}
