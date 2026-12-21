import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketSubscriberRequestRequest,
  ticketSubscriberRequestResponse,
} from '../../api/types/TicketSubscriberRequest';
import type { TicketSubscriberRequestType } from './TicketSubscriberRequestType';

export const TicketSubscriberRequest: core.serialization.Schema<
  TicketSubscriberRequest.Raw,
  ElevenLabs.TicketSubscriberRequest
> = ticketSubscriberRequestResponse;

export declare namespace TicketSubscriberRequest {
  export interface Raw {
    type?: TicketSubscriberRequestType.Raw | null;
    id: string;
  }
}
