import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketEventAiAgentAuthorResponseRequest,
  ticketEventAiAgentAuthorResponseResponse,
} from '../../api/types/TicketEventAiAgentAuthorResponse';
import type { TicketEventAiAgentAuthorResponseType } from './TicketEventAiAgentAuthorResponseType';

export const TicketEventAiAgentAuthorResponse: core.serialization.Schema<
  TicketEventAiAgentAuthorResponse.Raw,
  ElevenLabs.TicketEventAiAgentAuthorResponse
> = ticketEventAiAgentAuthorResponseResponse as unknown as core.serialization.Schema<
  TicketEventAiAgentAuthorResponse.Raw,
  ElevenLabs.TicketEventAiAgentAuthorResponse
>;

export declare namespace TicketEventAiAgentAuthorResponse {
  export interface Raw {
    type: TicketEventAiAgentAuthorResponseType.Raw;
    id: string;
    name: string | null;
  }
}
