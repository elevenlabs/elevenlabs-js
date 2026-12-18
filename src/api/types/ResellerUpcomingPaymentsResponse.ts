import * as core from '../../core';
import { ResellerUpcomingPayment, resellerUpcomingPayment } from './ResellerUpcomingPayment';

export interface ResellerUpcomingPaymentsResponse {
  payments: ResellerUpcomingPayment[];
}
/**
 * zurg schema for the ResellerUpcomingPaymentsResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const resellerUpcomingPaymentsResponse: core.serialization.Schema<
  any,
  ResellerUpcomingPaymentsResponse
> = core.serialization.object({
  payments: core.serialization.list(core.serialization.lazy(() => resellerUpcomingPayment)),
});
export const resellerUpcomingPaymentsResponseResponse = resellerUpcomingPaymentsResponse;
export const resellerUpcomingPaymentsResponseRequest = resellerUpcomingPaymentsResponse;
