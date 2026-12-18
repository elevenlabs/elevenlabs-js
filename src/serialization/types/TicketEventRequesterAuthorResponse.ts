import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketEventRequesterAuthorResponseRequest,
  ticketEventRequesterAuthorResponseResponse,
} from '../../api/types/TicketEventRequesterAuthorResponse';
import type { TicketEventRequesterAuthorResponseType } from './TicketEventRequesterAuthorResponseType';

export const TicketEventRequesterAuthorResponse: core.serialization.Schema<
  TicketEventRequesterAuthorResponse.Raw,
  ElevenLabs.TicketEventRequesterAuthorResponse
> = ticketEventRequesterAuthorResponseResponse as unknown as core.serialization.Schema<
  TicketEventRequesterAuthorResponse.Raw,
  ElevenLabs.TicketEventRequesterAuthorResponse
>;

export declare namespace TicketEventRequesterAuthorResponse {
  export interface Raw {
    id: string | null;
    first_name: string | null;
    last_name: string | null;
    full_name: string | null;
    email: string | null;
    type: TicketEventRequesterAuthorResponseType.Raw;
  }
}
