import * as core from '../../core';
import {
  TicketEventAiAgentAuthorResponseType,
  ticketEventAiAgentAuthorResponseType,
} from './TicketEventAiAgentAuthorResponseType';

export interface TicketEventAiAgentAuthorResponse {
  type: 'ai_agent';
  id: string;
  name?: string;
}
/**
 * zurg schema for the TicketEventAiAgentAuthorResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketEventAiAgentAuthorResponse: core.serialization.Schema<
  any,
  TicketEventAiAgentAuthorResponse
> = core.serialization.object({
  id: core.serialization.string(),
  name: core.serialization.string().optional(),
}) as unknown as core.serialization.Schema<any, TicketEventAiAgentAuthorResponse>;
export const ticketEventAiAgentAuthorResponseResponse = ticketEventAiAgentAuthorResponse;
export const ticketEventAiAgentAuthorResponseRequest = ticketEventAiAgentAuthorResponse;
