import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ticketSubscriberRequestType } from '../../api/types/TicketSubscriberRequestType';

export const TicketSubscriberRequestType: core.serialization.Schema<
  TicketSubscriberRequestType.Raw,
  ElevenLabs.TicketSubscriberRequestType
> = ticketSubscriberRequestType;

export declare namespace TicketSubscriberRequestType {
  export type Raw = 'human_agent';
}
