import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketRequesterResponseRequest,
  ticketRequesterResponseResponse,
} from '../../api/types/TicketRequesterResponse';

export const TicketRequesterResponse: core.serialization.Schema<
  TicketRequesterResponse.Raw,
  ElevenLabs.TicketRequesterResponse
> = ticketRequesterResponseResponse;

export declare namespace TicketRequesterResponse {
  export interface Raw {
    id: string;
    first_name: string | null;
    last_name: string | null;
    full_name: string | null;
    email: string | null;
  }
}
