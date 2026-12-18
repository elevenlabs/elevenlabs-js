import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketSubscribersChangedEventResponseRequest,
  ticketSubscribersChangedEventResponseResponse,
} from '../../api/types/TicketSubscribersChangedEventResponse';
import type { TicketEventVisibility } from './TicketEventVisibility';
import type { TicketSubscriberResponse } from './TicketSubscriberResponse';
import type { TicketSubscribersChangedEventResponseAuthor } from './TicketSubscribersChangedEventResponseAuthor';
import type { TicketSubscribersChangedEventResponseType } from './TicketSubscribersChangedEventResponseType';

export const TicketSubscribersChangedEventResponse: core.serialization.Schema<
  TicketSubscribersChangedEventResponse.Raw,
  ElevenLabs.TicketSubscribersChangedEventResponse
> = ticketSubscribersChangedEventResponseResponse as unknown as core.serialization.Schema<
  TicketSubscribersChangedEventResponse.Raw,
  ElevenLabs.TicketSubscribersChangedEventResponse
>;

export declare namespace TicketSubscribersChangedEventResponse {
  export interface Raw {
    id: string;
    visibility: TicketEventVisibility.Raw;
    author: TicketSubscribersChangedEventResponseAuthor.Raw;
    created_at_unix_secs: number;
    type: TicketSubscribersChangedEventResponseType.Raw;
    before: TicketSubscriberResponse.Raw[];
    after: TicketSubscriberResponse.Raw[];
  }
}
