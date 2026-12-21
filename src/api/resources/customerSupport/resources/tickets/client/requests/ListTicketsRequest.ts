import { TicketStatus, ticketStatus } from '../../../../../../types/TicketStatus';
import { TicketPriority, ticketPriority } from '../../../../../../types/TicketPriority';
import { TicketSlaStatus, ticketSlaStatus } from '../../../../../../types/TicketSlaStatus';
import {
  TicketDeadlineStatus,
  ticketDeadlineStatus,
} from '../../../../../../types/TicketDeadlineStatus';
import { TicketSortBy, ticketSortBy } from '../../../../../../types/TicketSortBy';
import { SortDirection, sortDirection } from '../../../../../../types/SortDirection';

export interface ListTicketsRequest {
  pageSize?: number;
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
  search?: string;
  status?: TicketStatus | TicketStatus[];
  priority?: TicketPriority | TicketPriority[];
  slaStatus?: TicketSlaStatus | TicketSlaStatus[];
  deadlineStatus?: TicketDeadlineStatus | TicketDeadlineStatus[];
  requesterUserId?: string | string[];
  assigneeId?: string | string[];
  /** Only return tickets with any of these tag IDs. */
  tagIds?: string | string[];
  unassigned?: boolean;
  /** The field to sort the results by */
  sortBy?: TicketSortBy;
  /** The direction to sort the results */
  sortDirection?: SortDirection;
}
