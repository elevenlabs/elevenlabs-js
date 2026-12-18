import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ticketDeadlineChangedEventResponseType } from '../../api/types/TicketDeadlineChangedEventResponseType';

export const TicketDeadlineChangedEventResponseType: core.serialization.Schema<
  TicketDeadlineChangedEventResponseType.Raw,
  ElevenLabs.TicketDeadlineChangedEventResponseType
> = ticketDeadlineChangedEventResponseType;

export declare namespace TicketDeadlineChangedEventResponseType {
  export type Raw = 'deadline_changed';
}
