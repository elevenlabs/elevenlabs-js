import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketArchivedEventResponseRequest,
  ticketArchivedEventResponseResponse,
} from '../../api/types/TicketArchivedEventResponse';
import type { TicketArchivedEventResponseAuthor } from './TicketArchivedEventResponseAuthor';
import type { TicketArchivedEventResponseType } from './TicketArchivedEventResponseType';
import type { TicketEventVisibility } from './TicketEventVisibility';

export const TicketArchivedEventResponse: core.serialization.Schema<
  TicketArchivedEventResponse.Raw,
  ElevenLabs.TicketArchivedEventResponse
> = ticketArchivedEventResponseResponse as unknown as core.serialization.Schema<
  TicketArchivedEventResponse.Raw,
  ElevenLabs.TicketArchivedEventResponse
>;

export declare namespace TicketArchivedEventResponse {
  export interface Raw {
    id: string;
    visibility: TicketEventVisibility.Raw;
    author: TicketArchivedEventResponseAuthor.Raw;
    created_at_unix_secs: number;
    type: TicketArchivedEventResponseType.Raw;
  }
}
