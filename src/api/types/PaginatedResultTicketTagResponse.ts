import * as core from '../../core';
import { TicketTagResponse, ticketTagResponse } from './TicketTagResponse';

export interface PaginatedResultTicketTagResponse {
  results: TicketTagResponse[];
  nextCursor?: string;
  hasMore?: boolean;
}
/**
 * zurg schema for the PaginatedResultTicketTagResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const paginatedResultTicketTagResponse: core.serialization.Schema<
  any,
  PaginatedResultTicketTagResponse
> = core.serialization.object({
  results: core.serialization.list(core.serialization.lazy(() => ticketTagResponse)),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean().optional()),
});
export const paginatedResultTicketTagResponseResponse = paginatedResultTicketTagResponse;
export const paginatedResultTicketTagResponseRequest = paginatedResultTicketTagResponse;
