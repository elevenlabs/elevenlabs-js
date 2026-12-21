import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ticketCreatedEventResponseType } from '../../api/types/TicketCreatedEventResponseType';

export const TicketCreatedEventResponseType: core.serialization.Schema<
  TicketCreatedEventResponseType.Raw,
  ElevenLabs.TicketCreatedEventResponseType
> = ticketCreatedEventResponseType;

export declare namespace TicketCreatedEventResponseType {
  export type Raw = 'ticket_created';
}
