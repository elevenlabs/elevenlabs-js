import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ticketTagIdsChangedEventResponseType } from '../../api/types/TicketTagIdsChangedEventResponseType';

export const TicketTagIdsChangedEventResponseType: core.serialization.Schema<
  TicketTagIdsChangedEventResponseType.Raw,
  ElevenLabs.TicketTagIdsChangedEventResponseType
> = ticketTagIdsChangedEventResponseType;

export declare namespace TicketTagIdsChangedEventResponseType {
  export type Raw = 'tag_ids_changed';
}
