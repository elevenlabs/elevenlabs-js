import * as core from '../../core';
import {
  TicketEventHumanAgentAuthorResponseType,
  ticketEventHumanAgentAuthorResponseType,
} from './TicketEventHumanAgentAuthorResponseType';

export interface TicketEventHumanAgentAuthorResponse {
  type: 'human_agent';
  id: string;
  name?: string;
  email?: string;
}
/**
 * zurg schema for the TicketEventHumanAgentAuthorResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketEventHumanAgentAuthorResponse: core.serialization.Schema<
  any,
  TicketEventHumanAgentAuthorResponse
> = core.serialization.object({
  id: core.serialization.string(),
  name: core.serialization.string().optional(),
  email: core.serialization.string().optional(),
}) as unknown as core.serialization.Schema<any, TicketEventHumanAgentAuthorResponse>;
export const ticketEventHumanAgentAuthorResponseResponse = ticketEventHumanAgentAuthorResponse;
export const ticketEventHumanAgentAuthorResponseRequest = ticketEventHumanAgentAuthorResponse;
