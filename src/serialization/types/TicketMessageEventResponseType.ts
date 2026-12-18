import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ticketMessageEventResponseType } from '../../api/types/TicketMessageEventResponseType';

export const TicketMessageEventResponseType: core.serialization.Schema<
  TicketMessageEventResponseType.Raw,
  ElevenLabs.TicketMessageEventResponseType
> = ticketMessageEventResponseType;

export declare namespace TicketMessageEventResponseType {
  export type Raw = 'message';
}
