import { ListLeadsRequestStatus, listLeadsRequestStatus } from '../../types/ListLeadsRequestStatus';
import {
  TerminalDisposition,
  terminalDisposition,
} from '../../../../../../../../types/TerminalDisposition';

export interface ListLeadsRequest {
  /** How many items to return at most. */
  pageSize?: number;
  /** Only leads whose ID, user ID or phone number contains this text. */
  search?: string;
  /** `in_progress` for leads still being called, `finished` for leads that won't be called again. */
  status?: ListLeadsRequestStatus;
  /** Only leads that finished in one of these ways. */
  disposition?: TerminalDisposition | TerminalDisposition[];
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
}
