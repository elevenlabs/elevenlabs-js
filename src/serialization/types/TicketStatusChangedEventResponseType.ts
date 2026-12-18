import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ticketStatusChangedEventResponseType } from '../../api/types/TicketStatusChangedEventResponseType';

export const TicketStatusChangedEventResponseType: core.serialization.Schema<
  TicketStatusChangedEventResponseType.Raw,
  ElevenLabs.TicketStatusChangedEventResponseType
> = ticketStatusChangedEventResponseType;

export declare namespace TicketStatusChangedEventResponseType {
  export type Raw = 'status_changed';
}
