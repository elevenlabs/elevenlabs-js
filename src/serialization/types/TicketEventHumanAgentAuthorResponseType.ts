import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ticketEventHumanAgentAuthorResponseType } from '../../api/types/TicketEventHumanAgentAuthorResponseType';

export const TicketEventHumanAgentAuthorResponseType: core.serialization.Schema<
  TicketEventHumanAgentAuthorResponseType.Raw,
  ElevenLabs.TicketEventHumanAgentAuthorResponseType
> = ticketEventHumanAgentAuthorResponseType;

export declare namespace TicketEventHumanAgentAuthorResponseType {
  export type Raw = 'human_agent';
}
