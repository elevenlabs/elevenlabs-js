import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ticketDeletedEventResponseType } from '../../api/types/TicketDeletedEventResponseType';

export const TicketDeletedEventResponseType: core.serialization.Schema<
  TicketDeletedEventResponseType.Raw,
  ElevenLabs.TicketDeletedEventResponseType
> = ticketDeletedEventResponseType;

export declare namespace TicketDeletedEventResponseType {
  export type Raw = 'ticket_deleted';
}
