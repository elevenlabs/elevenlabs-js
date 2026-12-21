import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ticketEventAiAgentAuthorResponseType } from '../../api/types/TicketEventAiAgentAuthorResponseType';

export const TicketEventAiAgentAuthorResponseType: core.serialization.Schema<
  TicketEventAiAgentAuthorResponseType.Raw,
  ElevenLabs.TicketEventAiAgentAuthorResponseType
> = ticketEventAiAgentAuthorResponseType;

export declare namespace TicketEventAiAgentAuthorResponseType {
  export type Raw = 'ai_agent';
}
