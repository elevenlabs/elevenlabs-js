import * as core from '../../../../../../core';
import {
  TicketSlaPolicyTargetInput,
  ticketSlaPolicyTargetInput,
} from '../../../../../types/TicketSlaPolicyTargetInput';

export interface CreateTicketSlaPolicyRequest {
  name: string;
  description?: string;
  targets: TicketSlaPolicyTargetInput[];
}
/**
 * zurg schema for the CreateTicketSlaPolicyRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createTicketSlaPolicyRequest: core.serialization.Schema<
  any,
  CreateTicketSlaPolicyRequest
> = core.serialization.object({
  name: core.serialization.string(),
  description: core.serialization.string().optional(),
  targets: core.serialization.list(core.serialization.lazy(() => ticketSlaPolicyTargetInput)),
});
export const createTicketSlaPolicyRequestResponse = createTicketSlaPolicyRequest;
export const createTicketSlaPolicyRequestRequest = createTicketSlaPolicyRequest;
