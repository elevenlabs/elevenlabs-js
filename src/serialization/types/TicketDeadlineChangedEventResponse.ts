import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketDeadlineChangedEventResponseRequest,
  ticketDeadlineChangedEventResponseResponse,
} from '../../api/types/TicketDeadlineChangedEventResponse';
import type { TicketDeadlineChangedEventResponseAuthor } from './TicketDeadlineChangedEventResponseAuthor';
import type { TicketDeadlineChangedEventResponseType } from './TicketDeadlineChangedEventResponseType';
import type { TicketEventVisibility } from './TicketEventVisibility';

export const TicketDeadlineChangedEventResponse: core.serialization.Schema<
  TicketDeadlineChangedEventResponse.Raw,
  ElevenLabs.TicketDeadlineChangedEventResponse
> = ticketDeadlineChangedEventResponseResponse as unknown as core.serialization.Schema<
  TicketDeadlineChangedEventResponse.Raw,
  ElevenLabs.TicketDeadlineChangedEventResponse
>;

export declare namespace TicketDeadlineChangedEventResponse {
  export interface Raw {
    id: string;
    visibility: TicketEventVisibility.Raw;
    author: TicketDeadlineChangedEventResponseAuthor.Raw;
    created_at_unix_secs: number;
    type: TicketDeadlineChangedEventResponseType.Raw;
    before: number | null;
    after: number | null;
  }
}
