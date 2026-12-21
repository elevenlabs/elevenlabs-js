import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketPriorityChangedEventResponseRequest,
  ticketPriorityChangedEventResponseResponse,
} from '../../api/types/TicketPriorityChangedEventResponse';
import type { TicketEventVisibility } from './TicketEventVisibility';
import type { TicketPriority } from './TicketPriority';
import type { TicketPriorityChangedEventResponseAuthor } from './TicketPriorityChangedEventResponseAuthor';
import type { TicketPriorityChangedEventResponseType } from './TicketPriorityChangedEventResponseType';

export const TicketPriorityChangedEventResponse: core.serialization.Schema<
  TicketPriorityChangedEventResponse.Raw,
  ElevenLabs.TicketPriorityChangedEventResponse
> = ticketPriorityChangedEventResponseResponse as unknown as core.serialization.Schema<
  TicketPriorityChangedEventResponse.Raw,
  ElevenLabs.TicketPriorityChangedEventResponse
>;

export declare namespace TicketPriorityChangedEventResponse {
  export interface Raw {
    id: string;
    visibility: TicketEventVisibility.Raw;
    author: TicketPriorityChangedEventResponseAuthor.Raw;
    created_at_unix_secs: number;
    type: TicketPriorityChangedEventResponseType.Raw;
    before: TicketPriority.Raw | null;
    after: TicketPriority.Raw | null;
  }
}
