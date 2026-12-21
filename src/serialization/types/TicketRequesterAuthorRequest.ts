import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketRequesterAuthorRequestRequest,
  ticketRequesterAuthorRequestResponse,
} from '../../api/types/TicketRequesterAuthorRequest';

export const TicketRequesterAuthorRequest: core.serialization.Schema<
  TicketRequesterAuthorRequest.Raw,
  ElevenLabs.TicketRequesterAuthorRequest
> = ticketRequesterAuthorRequestResponse;

export declare namespace TicketRequesterAuthorRequest {
  export interface Raw {}
}
