import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketHumanAgentAuthorRequestRequest,
  ticketHumanAgentAuthorRequestResponse,
} from '../../api/types/TicketHumanAgentAuthorRequest';

export const TicketHumanAgentAuthorRequest: core.serialization.Schema<
  TicketHumanAgentAuthorRequest.Raw,
  ElevenLabs.TicketHumanAgentAuthorRequest
> = ticketHumanAgentAuthorRequestResponse;

export declare namespace TicketHumanAgentAuthorRequest {
  export interface Raw {}
}
