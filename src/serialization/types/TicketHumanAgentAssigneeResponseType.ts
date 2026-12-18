import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ticketHumanAgentAssigneeResponseType } from '../../api/types/TicketHumanAgentAssigneeResponseType';

export const TicketHumanAgentAssigneeResponseType: core.serialization.Schema<
  TicketHumanAgentAssigneeResponseType.Raw,
  ElevenLabs.TicketHumanAgentAssigneeResponseType
> = ticketHumanAgentAssigneeResponseType;

export declare namespace TicketHumanAgentAssigneeResponseType {
  export type Raw = 'human_agent';
}
