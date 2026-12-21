import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketHumanAgentAssigneeRequestRequest,
  ticketHumanAgentAssigneeRequestResponse,
} from '../../api/types/TicketHumanAgentAssigneeRequest';

export const TicketHumanAgentAssigneeRequest: core.serialization.Schema<
  TicketHumanAgentAssigneeRequest.Raw,
  ElevenLabs.TicketHumanAgentAssigneeRequest
> = ticketHumanAgentAssigneeRequestResponse;

export declare namespace TicketHumanAgentAssigneeRequest {
  export interface Raw {
    id: string;
  }
}
