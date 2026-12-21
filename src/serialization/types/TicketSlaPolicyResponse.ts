import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketSlaPolicyResponseRequest,
  ticketSlaPolicyResponseResponse,
} from '../../api/types/TicketSlaPolicyResponse';
import type { TicketSlaPolicyTargetOutput } from './TicketSlaPolicyTargetOutput';

export const TicketSlaPolicyResponse: core.serialization.Schema<
  TicketSlaPolicyResponse.Raw,
  ElevenLabs.TicketSlaPolicyResponse
> = ticketSlaPolicyResponseResponse;

export declare namespace TicketSlaPolicyResponse {
  export interface Raw {
    id: string;
    name: string;
    description: string | null;
    targets: TicketSlaPolicyTargetOutput.Raw[];
    archived: boolean;
    created_at_unix_secs: number;
    updated_at_unix_secs: number;
  }
}
