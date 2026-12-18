import * as core from '../../core';

export const TicketEventVisibility = {
  Public: 'public',
  Internal: 'internal',
} as const;

export type TicketEventVisibility =
  (typeof TicketEventVisibility)[keyof typeof TicketEventVisibility];

export const ticketEventVisibility: core.serialization.Schema<any, TicketEventVisibility> =
  core.serialization.enum_(['public', 'internal']);
