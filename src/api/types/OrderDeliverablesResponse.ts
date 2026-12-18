import * as core from '../../core';
import { DeliverableInfo, deliverableInfo } from './DeliverableInfo';

export interface OrderDeliverablesResponse {
  /** The list of delivered files for the order. Empty if the order is not yet completed. */
  deliverables: DeliverableInfo[];
}
/**
 * zurg schema for the OrderDeliverablesResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const orderDeliverablesResponse: core.serialization.Schema<any, OrderDeliverablesResponse> =
  core.serialization.object({
    deliverables: core.serialization.list(core.serialization.lazy(() => deliverableInfo)),
  });
export const orderDeliverablesResponseResponse = orderDeliverablesResponse;
export const orderDeliverablesResponseRequest = orderDeliverablesResponse;
