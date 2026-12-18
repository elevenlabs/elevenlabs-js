import * as core from '../../core';
import { ResellerInvoiceStatus, resellerInvoiceStatus } from './ResellerInvoiceStatus';

/**
 * One charge to the reseller's card, paying for one workspace's invoice.
 */
export interface ResellerInvoiceSummary {
  invoiceId: string;
  /** The workspace this charge paid for. */
  workspaceId?: string;
  workspaceName: string;
  /** `open` while the card is still being retried; `void` once retries ran out and the workspace's plan was ended. */
  status: ResellerInvoiceStatus;
  /** Invoice total, in the currency's minor unit. */
  amountCents: number;
  currency: string;
  createdUnix: number;
  paidUnix?: number;
  /** Stripe's hosted payment page, only while open. */
  payUrl?: string;
  pdfUrl?: string;
}
/**
 * zurg schema for the ResellerInvoiceSummary model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const resellerInvoiceSummary: core.serialization.Schema<any, ResellerInvoiceSummary> =
  core.serialization.object({
    invoiceId: core.serialization.property('invoice_id', core.serialization.string()),
    workspaceId: core.serialization.property(
      'workspace_id',
      core.serialization.string().optional(),
    ),
    workspaceName: core.serialization.property('workspace_name', core.serialization.string()),
    status: core.serialization.lazy(() => resellerInvoiceStatus),
    amountCents: core.serialization.property('amount_cents', core.serialization.number()),
    currency: core.serialization.string(),
    createdUnix: core.serialization.property('created_unix', core.serialization.number()),
    paidUnix: core.serialization.property('paid_unix', core.serialization.number().optional()),
    payUrl: core.serialization.property('pay_url', core.serialization.string().optional()),
    pdfUrl: core.serialization.property('pdf_url', core.serialization.string().optional()),
  });
export const resellerInvoiceSummaryResponse = resellerInvoiceSummary;
export const resellerInvoiceSummaryRequest = resellerInvoiceSummary;
