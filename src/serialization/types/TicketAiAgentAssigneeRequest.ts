import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketAiAgentAssigneeRequestRequest,
  ticketAiAgentAssigneeRequestResponse,
} from '../../api/types/TicketAiAgentAssigneeRequest';

export const TicketAiAgentAssigneeRequest: core.serialization.Schema<
  TicketAiAgentAssigneeRequest.Raw,
  ElevenLabs.TicketAiAgentAssigneeRequest
> = ticketAiAgentAssigneeRequestResponse;

export declare namespace TicketAiAgentAssigneeRequest {
  export interface Raw {
    id: string;
  }
}
