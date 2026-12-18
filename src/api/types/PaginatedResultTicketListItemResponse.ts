import * as core from '../../core';
import { TicketListItemResponse, ticketListItemResponse } from './TicketListItemResponse';

export interface PaginatedResultTicketListItemResponse {
  results: TicketListItemResponse[];
  nextCursor?: string;
  hasMore?: boolean;
}
/**
 * zurg schema for the PaginatedResultTicketListItemResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const paginatedResultTicketListItemResponse: core.serialization.Schema<
  any,
  PaginatedResultTicketListItemResponse
> = core.serialization.object({
  results: core.serialization.list(core.serialization.lazy(() => ticketListItemResponse)),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean().optional()),
});
export const paginatedResultTicketListItemResponseResponse = paginatedResultTicketListItemResponse;
export const paginatedResultTicketListItemResponseRequest = paginatedResultTicketListItemResponse;
