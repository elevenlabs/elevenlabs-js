import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketDeletedEventResponseRequest,
  ticketDeletedEventResponseResponse,
} from '../../api/types/TicketDeletedEventResponse';
import type { TicketDeletedEventResponseAuthor } from './TicketDeletedEventResponseAuthor';
import type { TicketDeletedEventResponseType } from './TicketDeletedEventResponseType';
import type { TicketEventVisibility } from './TicketEventVisibility';

export const TicketDeletedEventResponse: core.serialization.Schema<
  TicketDeletedEventResponse.Raw,
  ElevenLabs.TicketDeletedEventResponse
> = ticketDeletedEventResponseResponse as unknown as core.serialization.Schema<
  TicketDeletedEventResponse.Raw,
  ElevenLabs.TicketDeletedEventResponse
>;

export declare namespace TicketDeletedEventResponse {
  export interface Raw {
    id: string;
    visibility: TicketEventVisibility.Raw;
    author: TicketDeletedEventResponseAuthor.Raw;
    created_at_unix_secs: number;
    type: TicketDeletedEventResponseType.Raw;
  }
}
