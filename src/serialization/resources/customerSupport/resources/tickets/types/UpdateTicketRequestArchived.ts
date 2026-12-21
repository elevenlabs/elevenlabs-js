import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { updateTicketRequestArchived } from '../../../../../../api/resources/customerSupport/resources/tickets/types/UpdateTicketRequestArchived';

export const UpdateTicketRequestArchived: core.serialization.Schema<
  UpdateTicketRequestArchived.Raw,
  ElevenLabs.customerSupport.tickets.UpdateTicketRequestArchived
> = updateTicketRequestArchived;

export declare namespace UpdateTicketRequestArchived {
  export type Raw = true;
}
