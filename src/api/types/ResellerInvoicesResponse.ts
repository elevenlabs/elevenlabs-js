import * as core from '../../core';
import { ResellerInvoiceSummary, resellerInvoiceSummary } from './ResellerInvoiceSummary';

export interface ResellerInvoicesResponse {
  invoices: ResellerInvoiceSummary[];
  nextCursor?: string;
  hasMore?: boolean;
}
/**
 * zurg schema for the ResellerInvoicesResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const resellerInvoicesResponse: core.serialization.Schema<any, ResellerInvoicesResponse> =
  core.serialization.object({
    invoices: core.serialization.list(core.serialization.lazy(() => resellerInvoiceSummary)),
    nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
    hasMore: core.serialization.property('has_more', core.serialization.boolean().optional()),
  });
export const resellerInvoicesResponseResponse = resellerInvoicesResponse;
export const resellerInvoicesResponseRequest = resellerInvoicesResponse;
