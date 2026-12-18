import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketEventThirdPartyAuthorResponseRequest,
  ticketEventThirdPartyAuthorResponseResponse,
} from '../../api/types/TicketEventThirdPartyAuthorResponse';
import type { TicketEventThirdPartyAuthorResponseType } from './TicketEventThirdPartyAuthorResponseType';

export const TicketEventThirdPartyAuthorResponse: core.serialization.Schema<
  TicketEventThirdPartyAuthorResponse.Raw,
  ElevenLabs.TicketEventThirdPartyAuthorResponse
> = ticketEventThirdPartyAuthorResponseResponse as unknown as core.serialization.Schema<
  TicketEventThirdPartyAuthorResponse.Raw,
  ElevenLabs.TicketEventThirdPartyAuthorResponse
>;

export declare namespace TicketEventThirdPartyAuthorResponse {
  export interface Raw {
    id: string;
    first_name: string | null;
    last_name: string | null;
    full_name: string | null;
    email: string | null;
    type: TicketEventThirdPartyAuthorResponseType.Raw;
  }
}
