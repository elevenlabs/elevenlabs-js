import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketEventHumanAgentAuthorResponseRequest,
  ticketEventHumanAgentAuthorResponseResponse,
} from '../../api/types/TicketEventHumanAgentAuthorResponse';
import type { TicketEventHumanAgentAuthorResponseType } from './TicketEventHumanAgentAuthorResponseType';

export const TicketEventHumanAgentAuthorResponse: core.serialization.Schema<
  TicketEventHumanAgentAuthorResponse.Raw,
  ElevenLabs.TicketEventHumanAgentAuthorResponse
> = ticketEventHumanAgentAuthorResponseResponse as unknown as core.serialization.Schema<
  TicketEventHumanAgentAuthorResponse.Raw,
  ElevenLabs.TicketEventHumanAgentAuthorResponse
>;

export declare namespace TicketEventHumanAgentAuthorResponse {
  export interface Raw {
    type: TicketEventHumanAgentAuthorResponseType.Raw;
    id: string;
    name: string | null;
    email: string | null;
  }
}
