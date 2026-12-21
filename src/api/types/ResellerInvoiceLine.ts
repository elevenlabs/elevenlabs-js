import * as core from '../../core';
import { ResellerInvoiceLineKind, resellerInvoiceLineKind } from './ResellerInvoiceLineKind';

/**
 * One line of the workspace's invoice; an `adjustment` line covers any remainder, so lines sum to the charge.
 */
export interface ResellerInvoiceLine {
  kind: ResellerInvoiceLineKind;
  description: string;
  quantity?: number;
  /** Negative for a proration credit. */
  amountCents: number;
  periodStartUnix: number;
  periodEndUnix: number;
}
/**
 * zurg schema for the ResellerInvoiceLine model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const resellerInvoiceLine: core.serialization.Schema<any, ResellerInvoiceLine> =
  core.serialization.object({
    kind: core.serialization.lazy(() => resellerInvoiceLineKind),
    description: core.serialization.string(),
    quantity: core.serialization.number().optional(),
    amountCents: core.serialization.property('amount_cents', core.serialization.number()),
    periodStartUnix: core.serialization.property('period_start_unix', core.serialization.number()),
    periodEndUnix: core.serialization.property('period_end_unix', core.serialization.number()),
  });
export const resellerInvoiceLineResponse = resellerInvoiceLine;
export const resellerInvoiceLineRequest = resellerInvoiceLine;
