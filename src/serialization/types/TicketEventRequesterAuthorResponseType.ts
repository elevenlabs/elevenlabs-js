import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ticketEventRequesterAuthorResponseType } from '../../api/types/TicketEventRequesterAuthorResponseType';

export const TicketEventRequesterAuthorResponseType: core.serialization.Schema<
  TicketEventRequesterAuthorResponseType.Raw,
  ElevenLabs.TicketEventRequesterAuthorResponseType
> = ticketEventRequesterAuthorResponseType;

export declare namespace TicketEventRequesterAuthorResponseType {
  export type Raw = 'requester';
}
