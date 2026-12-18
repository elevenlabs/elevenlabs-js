import * as core from '../../../../../../core';

export const updateTicketRequestArchived: core.serialization.Schema<
  any,
  UpdateTicketRequestArchived
> = core.serialization.booleanLiteral(true);

export type UpdateTicketRequestArchived = true;
