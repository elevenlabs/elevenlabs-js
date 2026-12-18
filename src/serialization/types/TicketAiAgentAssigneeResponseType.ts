import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ticketAiAgentAssigneeResponseType } from '../../api/types/TicketAiAgentAssigneeResponseType';

export const TicketAiAgentAssigneeResponseType: core.serialization.Schema<
  TicketAiAgentAssigneeResponseType.Raw,
  ElevenLabs.TicketAiAgentAssigneeResponseType
> = ticketAiAgentAssigneeResponseType;

export declare namespace TicketAiAgentAssigneeResponseType {
  export type Raw = 'ai_agent';
}
