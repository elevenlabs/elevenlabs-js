import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ticketSubscriberResponseType } from '../../api/types/TicketSubscriberResponseType';

export const TicketSubscriberResponseType: core.serialization.Schema<
  TicketSubscriberResponseType.Raw,
  ElevenLabs.TicketSubscriberResponseType
> = ticketSubscriberResponseType;

export declare namespace TicketSubscriberResponseType {
  export type Raw = 'human_agent';
}
