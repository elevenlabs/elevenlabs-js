import * as core from '../../../../../../core';
import {
  TicketSlaPolicyTargetInput,
  ticketSlaPolicyTargetInput,
} from '../../../../../types/TicketSlaPolicyTargetInput';

export interface UpdateTicketSlaPolicyRequest {
  name?: string;
  description?: string;
  targets?: TicketSlaPolicyTargetInput[];
  archived?: boolean;
}
/**
 * zurg schema for the UpdateTicketSlaPolicyRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateTicketSlaPolicyRequest: core.serialization.Schema<
  any,
  UpdateTicketSlaPolicyRequest
> = core.serialization.object({
  name: core.serialization.string().optional(),
  description: core.serialization.string().optional(),
  targets: core.serialization
    .list(core.serialization.lazy(() => ticketSlaPolicyTargetInput))
    .optional(),
  archived: core.serialization.boolean().optional(),
});
export const updateTicketSlaPolicyRequestResponse = updateTicketSlaPolicyRequest;
export const updateTicketSlaPolicyRequestRequest = updateTicketSlaPolicyRequest;
