import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ticketSubscribersChangedEventResponseType } from '../../api/types/TicketSubscribersChangedEventResponseType';

export const TicketSubscribersChangedEventResponseType: core.serialization.Schema<
  TicketSubscribersChangedEventResponseType.Raw,
  ElevenLabs.TicketSubscribersChangedEventResponseType
> = ticketSubscribersChangedEventResponseType;

export declare namespace TicketSubscribersChangedEventResponseType {
  export type Raw = 'subscribers_changed';
}
