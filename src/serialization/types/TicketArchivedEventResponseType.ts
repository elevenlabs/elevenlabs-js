import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ticketArchivedEventResponseType } from '../../api/types/TicketArchivedEventResponseType';

export const TicketArchivedEventResponseType: core.serialization.Schema<
  TicketArchivedEventResponseType.Raw,
  ElevenLabs.TicketArchivedEventResponseType
> = ticketArchivedEventResponseType;

export declare namespace TicketArchivedEventResponseType {
  export type Raw = 'ticket_archived';
}
