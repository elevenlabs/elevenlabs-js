import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketSubjectChangedEventResponseRequest,
  ticketSubjectChangedEventResponseResponse,
} from '../../api/types/TicketSubjectChangedEventResponse';
import type { TicketEventVisibility } from './TicketEventVisibility';
import type { TicketSubjectChangedEventResponseAuthor } from './TicketSubjectChangedEventResponseAuthor';
import type { TicketSubjectChangedEventResponseType } from './TicketSubjectChangedEventResponseType';

export const TicketSubjectChangedEventResponse: core.serialization.Schema<
  TicketSubjectChangedEventResponse.Raw,
  ElevenLabs.TicketSubjectChangedEventResponse
> = ticketSubjectChangedEventResponseResponse as unknown as core.serialization.Schema<
  TicketSubjectChangedEventResponse.Raw,
  ElevenLabs.TicketSubjectChangedEventResponse
>;

export declare namespace TicketSubjectChangedEventResponse {
  export interface Raw {
    id: string;
    visibility: TicketEventVisibility.Raw;
    author: TicketSubjectChangedEventResponseAuthor.Raw;
    created_at_unix_secs: number;
    type: TicketSubjectChangedEventResponseType.Raw;
    before: string;
    after: string;
  }
}
