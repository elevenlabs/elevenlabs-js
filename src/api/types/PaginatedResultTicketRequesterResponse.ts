import * as core from '../../core';
import { TicketRequesterResponse, ticketRequesterResponse } from './TicketRequesterResponse';

export interface PaginatedResultTicketRequesterResponse {
  results: TicketRequesterResponse[];
  nextCursor?: string;
  hasMore?: boolean;
}
/**
 * zurg schema for the PaginatedResultTicketRequesterResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const paginatedResultTicketRequesterResponse: core.serialization.Schema<
  any,
  PaginatedResultTicketRequesterResponse
> = core.serialization.object({
  results: core.serialization.list(core.serialization.lazy(() => ticketRequesterResponse)),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean().optional()),
});
export const paginatedResultTicketRequesterResponseResponse =
  paginatedResultTicketRequesterResponse;
export const paginatedResultTicketRequesterResponseRequest = paginatedResultTicketRequesterResponse;
