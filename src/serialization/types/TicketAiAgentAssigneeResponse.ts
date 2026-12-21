import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketAiAgentAssigneeResponseRequest,
  ticketAiAgentAssigneeResponseResponse,
} from '../../api/types/TicketAiAgentAssigneeResponse';
import type { TicketAiAgentAssigneeResponseType } from './TicketAiAgentAssigneeResponseType';

export const TicketAiAgentAssigneeResponse: core.serialization.Schema<
  TicketAiAgentAssigneeResponse.Raw,
  ElevenLabs.TicketAiAgentAssigneeResponse
> = ticketAiAgentAssigneeResponseResponse as unknown as core.serialization.Schema<
  TicketAiAgentAssigneeResponse.Raw,
  ElevenLabs.TicketAiAgentAssigneeResponse
>;

export declare namespace TicketAiAgentAssigneeResponse {
  export interface Raw {
    type: TicketAiAgentAssigneeResponseType.Raw;
    id: string;
    name: string | null;
  }
}
