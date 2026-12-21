import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ticketEventThirdPartyAuthorResponseType } from '../../api/types/TicketEventThirdPartyAuthorResponseType';

export const TicketEventThirdPartyAuthorResponseType: core.serialization.Schema<
  TicketEventThirdPartyAuthorResponseType.Raw,
  ElevenLabs.TicketEventThirdPartyAuthorResponseType
> = ticketEventThirdPartyAuthorResponseType;

export declare namespace TicketEventThirdPartyAuthorResponseType {
  export type Raw = 'third_party';
}
