import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketTagResponseRequest,
  ticketTagResponseResponse,
} from '../../api/types/TicketTagResponse';

export const TicketTagResponse: core.serialization.Schema<
  TicketTagResponse.Raw,
  ElevenLabs.TicketTagResponse
> = ticketTagResponseResponse;

export declare namespace TicketTagResponse {
  export interface Raw {
    id: string;
    name: string;
    archived: boolean;
  }
}
