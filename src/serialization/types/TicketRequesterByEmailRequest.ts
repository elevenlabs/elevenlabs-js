import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketRequesterByEmailRequestRequest,
  ticketRequesterByEmailRequestResponse,
} from '../../api/types/TicketRequesterByEmailRequest';

export const TicketRequesterByEmailRequest: core.serialization.Schema<
  TicketRequesterByEmailRequest.Raw,
  ElevenLabs.TicketRequesterByEmailRequest
> = ticketRequesterByEmailRequestResponse;

export declare namespace TicketRequesterByEmailRequest {
  export interface Raw {
    value: string;
    full_name?: string | null;
  }
}
