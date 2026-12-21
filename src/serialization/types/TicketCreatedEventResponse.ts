import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketCreatedEventResponseRequest,
  ticketCreatedEventResponseResponse,
} from '../../api/types/TicketCreatedEventResponse';
import type { TicketCreatedEventResponseAuthor } from './TicketCreatedEventResponseAuthor';
import type { TicketCreatedEventResponseType } from './TicketCreatedEventResponseType';
import type { TicketEventVisibility } from './TicketEventVisibility';
import type { TicketPriority } from './TicketPriority';

export const TicketCreatedEventResponse: core.serialization.Schema<
  TicketCreatedEventResponse.Raw,
  ElevenLabs.TicketCreatedEventResponse
> = ticketCreatedEventResponseResponse as unknown as core.serialization.Schema<
  TicketCreatedEventResponse.Raw,
  ElevenLabs.TicketCreatedEventResponse
>;

export declare namespace TicketCreatedEventResponse {
  export interface Raw {
    id: string;
    visibility: TicketEventVisibility.Raw;
    author: TicketCreatedEventResponseAuthor.Raw;
    created_at_unix_secs: number;
    type: TicketCreatedEventResponseType.Raw;
    priority: TicketPriority.Raw | null;
  }
}
