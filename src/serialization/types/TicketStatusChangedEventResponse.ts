import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketStatusChangedEventResponseRequest,
  ticketStatusChangedEventResponseResponse,
} from '../../api/types/TicketStatusChangedEventResponse';
import type { TicketEventVisibility } from './TicketEventVisibility';
import type { TicketStatus } from './TicketStatus';
import type { TicketStatusChangedEventResponseAuthor } from './TicketStatusChangedEventResponseAuthor';
import type { TicketStatusChangedEventResponseType } from './TicketStatusChangedEventResponseType';

export const TicketStatusChangedEventResponse: core.serialization.Schema<
  TicketStatusChangedEventResponse.Raw,
  ElevenLabs.TicketStatusChangedEventResponse
> = ticketStatusChangedEventResponseResponse as unknown as core.serialization.Schema<
  TicketStatusChangedEventResponse.Raw,
  ElevenLabs.TicketStatusChangedEventResponse
>;

export declare namespace TicketStatusChangedEventResponse {
  export interface Raw {
    id: string;
    visibility: TicketEventVisibility.Raw;
    author: TicketStatusChangedEventResponseAuthor.Raw;
    created_at_unix_secs: number;
    type: TicketStatusChangedEventResponseType.Raw;
    before: TicketStatus.Raw;
    after: TicketStatus.Raw;
  }
}
