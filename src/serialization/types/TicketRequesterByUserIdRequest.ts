import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketRequesterByUserIdRequestRequest,
  ticketRequesterByUserIdRequestResponse,
} from '../../api/types/TicketRequesterByUserIdRequest';

export const TicketRequesterByUserIdRequest: core.serialization.Schema<
  TicketRequesterByUserIdRequest.Raw,
  ElevenLabs.TicketRequesterByUserIdRequest
> = ticketRequesterByUserIdRequestResponse;

export declare namespace TicketRequesterByUserIdRequest {
  export interface Raw {
    value: string;
  }
}
