import * as core from '../../../../../../core';
import {
  CreateTicketMessageRequestAuthor,
  createTicketMessageRequestAuthor,
} from './CreateTicketMessageRequestAuthor';
import {
  TicketEventVisibility,
  ticketEventVisibility,
} from '../../../../../types/TicketEventVisibility';
import { TicketStatus, ticketStatus } from '../../../../../types/TicketStatus';

export interface CreateTicketMessageRequest {
  author: CreateTicketMessageRequestAuthor;
  body: string;
  visibility: TicketEventVisibility;
  status?: TicketStatus;
}
/**
 * zurg schema for the CreateTicketMessageRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createTicketMessageRequest: core.serialization.Schema<
  any,
  CreateTicketMessageRequest
> = core.serialization.object({
  author: core.serialization.lazy(() => createTicketMessageRequestAuthor),
  body: core.serialization.string(),
  visibility: core.serialization.lazy(() => ticketEventVisibility),
  status: core.serialization.lazy(() => ticketStatus).optional(),
});
export const createTicketMessageRequestResponse = createTicketMessageRequest;
export const createTicketMessageRequestRequest = createTicketMessageRequest;
