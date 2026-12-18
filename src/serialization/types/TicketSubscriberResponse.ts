import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketSubscriberResponseRequest,
  ticketSubscriberResponseResponse,
} from '../../api/types/TicketSubscriberResponse';
import type { TicketSubscriberResponseType } from './TicketSubscriberResponseType';

export const TicketSubscriberResponse: core.serialization.Schema<
  TicketSubscriberResponse.Raw,
  ElevenLabs.TicketSubscriberResponse
> = ticketSubscriberResponseResponse;

export declare namespace TicketSubscriberResponse {
  export interface Raw {
    type: TicketSubscriberResponseType.Raw;
    id: string;
    name: string | null;
    email: string | null;
  }
}
