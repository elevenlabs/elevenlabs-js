import * as core from '../../core';

export const TicketTagIdsChangedEventResponseType = {
  TagIdsChanged: 'tag_ids_changed',
} as const;

export type TicketTagIdsChangedEventResponseType =
  (typeof TicketTagIdsChangedEventResponseType)[keyof typeof TicketTagIdsChangedEventResponseType];

export const ticketTagIdsChangedEventResponseType: core.serialization.Schema<
  any,
  TicketTagIdsChangedEventResponseType
> = core.serialization.stringLiteral('tag_ids_changed');
