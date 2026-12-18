import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketHumanAgentAssigneeResponseRequest,
  ticketHumanAgentAssigneeResponseResponse,
} from '../../api/types/TicketHumanAgentAssigneeResponse';
import type { TicketHumanAgentAssigneeResponseType } from './TicketHumanAgentAssigneeResponseType';

export const TicketHumanAgentAssigneeResponse: core.serialization.Schema<
  TicketHumanAgentAssigneeResponse.Raw,
  ElevenLabs.TicketHumanAgentAssigneeResponse
> = ticketHumanAgentAssigneeResponseResponse as unknown as core.serialization.Schema<
  TicketHumanAgentAssigneeResponse.Raw,
  ElevenLabs.TicketHumanAgentAssigneeResponse
>;

export declare namespace TicketHumanAgentAssigneeResponse {
  export interface Raw {
    type: TicketHumanAgentAssigneeResponseType.Raw;
    id: string;
    name: string | null;
    email: string | null;
  }
}
