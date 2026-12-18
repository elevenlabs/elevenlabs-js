import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketTagIdsChangedEventResponseRequest,
  ticketTagIdsChangedEventResponseResponse,
} from '../../api/types/TicketTagIdsChangedEventResponse';
import type { TicketEventVisibility } from './TicketEventVisibility';
import type { TicketTagIdsChangedEventResponseAuthor } from './TicketTagIdsChangedEventResponseAuthor';
import type { TicketTagIdsChangedEventResponseType } from './TicketTagIdsChangedEventResponseType';

export const TicketTagIdsChangedEventResponse: core.serialization.Schema<
  TicketTagIdsChangedEventResponse.Raw,
  ElevenLabs.TicketTagIdsChangedEventResponse
> = ticketTagIdsChangedEventResponseResponse as unknown as core.serialization.Schema<
  TicketTagIdsChangedEventResponse.Raw,
  ElevenLabs.TicketTagIdsChangedEventResponse
>;

export declare namespace TicketTagIdsChangedEventResponse {
  export interface Raw {
    id: string;
    visibility: TicketEventVisibility.Raw;
    author: TicketTagIdsChangedEventResponseAuthor.Raw;
    created_at_unix_secs: number;
    type: TicketTagIdsChangedEventResponseType.Raw;
    before: string[];
    after: string[];
  }
}
