import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketMessageEventResponseRequest,
  ticketMessageEventResponseResponse,
} from '../../api/types/TicketMessageEventResponse';
import type { TicketEventVisibility } from './TicketEventVisibility';
import type { TicketMessageEventResponseAuthor } from './TicketMessageEventResponseAuthor';
import type { TicketMessageEventResponseType } from './TicketMessageEventResponseType';

export const TicketMessageEventResponse: core.serialization.Schema<
  TicketMessageEventResponse.Raw,
  ElevenLabs.TicketMessageEventResponse
> = ticketMessageEventResponseResponse as unknown as core.serialization.Schema<
  TicketMessageEventResponse.Raw,
  ElevenLabs.TicketMessageEventResponse
>;

export declare namespace TicketMessageEventResponse {
  export interface Raw {
    id: string;
    visibility: TicketEventVisibility.Raw;
    author: TicketMessageEventResponseAuthor.Raw;
    created_at_unix_secs: number;
    type: TicketMessageEventResponseType.Raw;
    body: string;
  }
}
