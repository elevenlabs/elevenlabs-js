import * as core from '../../core';
import { TicketSlaPolicyResponse, ticketSlaPolicyResponse } from './TicketSlaPolicyResponse';

export interface PaginatedResultTicketSlaPolicyResponse {
  results: TicketSlaPolicyResponse[];
  nextCursor?: string;
  hasMore?: boolean;
}
/**
 * zurg schema for the PaginatedResultTicketSlaPolicyResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const paginatedResultTicketSlaPolicyResponse: core.serialization.Schema<
  any,
  PaginatedResultTicketSlaPolicyResponse
> = core.serialization.object({
  results: core.serialization.list(core.serialization.lazy(() => ticketSlaPolicyResponse)),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean().optional()),
});
export const paginatedResultTicketSlaPolicyResponseResponse =
  paginatedResultTicketSlaPolicyResponse;
export const paginatedResultTicketSlaPolicyResponseRequest = paginatedResultTicketSlaPolicyResponse;
