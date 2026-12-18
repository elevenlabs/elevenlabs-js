import * as core from '../../core';

export const TicketEventThirdPartyAuthorResponseType = {
  ThirdParty: 'third_party',
} as const;

export type TicketEventThirdPartyAuthorResponseType =
  (typeof TicketEventThirdPartyAuthorResponseType)[keyof typeof TicketEventThirdPartyAuthorResponseType];

export const ticketEventThirdPartyAuthorResponseType: core.serialization.Schema<
  any,
  TicketEventThirdPartyAuthorResponseType
> = core.serialization.stringLiteral('third_party');
