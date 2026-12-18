import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ticketPriorityChangedEventResponseType } from '../../api/types/TicketPriorityChangedEventResponseType';

export const TicketPriorityChangedEventResponseType: core.serialization.Schema<
  TicketPriorityChangedEventResponseType.Raw,
  ElevenLabs.TicketPriorityChangedEventResponseType
> = ticketPriorityChangedEventResponseType;

export declare namespace TicketPriorityChangedEventResponseType {
  export type Raw = 'priority_changed';
}
