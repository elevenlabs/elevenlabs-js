import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketRequesterBySlackRequestRequest,
  ticketRequesterBySlackRequestResponse,
} from '../../api/types/TicketRequesterBySlackRequest';

export const TicketRequesterBySlackRequest: core.serialization.Schema<
  TicketRequesterBySlackRequest.Raw,
  ElevenLabs.TicketRequesterBySlackRequest
> = ticketRequesterBySlackRequestResponse;

export declare namespace TicketRequesterBySlackRequest {
  export interface Raw {
    team_id: string;
    user_id: string;
    full_name?: string | null;
  }
}
