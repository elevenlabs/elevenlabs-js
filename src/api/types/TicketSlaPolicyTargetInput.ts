import * as core from '../../core';
import { SlaMetric, slaMetric } from './SlaMetric';
import { TicketPriority, ticketPriority } from './TicketPriority';

export interface TicketSlaPolicyTargetInput {
  metric: SlaMetric;
  priority?: TicketPriority;
  durationSecs: number;
}
/**
 * zurg schema for the TicketSlaPolicyTargetInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketSlaPolicyTargetInput: core.serialization.Schema<
  any,
  TicketSlaPolicyTargetInput
> = core.serialization.object({
  metric: core.serialization.lazy(() => slaMetric),
  priority: core.serialization.lazy(() => ticketPriority).optional(),
  durationSecs: core.serialization.property('duration_secs', core.serialization.number()),
});
export const ticketSlaPolicyTargetInputResponse = ticketSlaPolicyTargetInput;
export const ticketSlaPolicyTargetInputRequest = ticketSlaPolicyTargetInput;
