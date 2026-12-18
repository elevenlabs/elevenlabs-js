import * as core from '../../core';

export const TicketSortBy = {
  UpdatedAt: 'updated_at',
} as const;

export type TicketSortBy = (typeof TicketSortBy)[keyof typeof TicketSortBy];

export const ticketSortBy: core.serialization.Schema<any, TicketSortBy> =
  core.serialization.stringLiteral('updated_at');
