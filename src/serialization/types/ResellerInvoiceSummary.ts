import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerInvoiceSummaryRequest,
  resellerInvoiceSummaryResponse,
} from '../../api/types/ResellerInvoiceSummary';
import type { ResellerInvoiceStatus } from './ResellerInvoiceStatus';

export const ResellerInvoiceSummary: core.serialization.Schema<
  ResellerInvoiceSummary.Raw,
  ElevenLabs.ResellerInvoiceSummary
> = resellerInvoiceSummaryResponse;

export declare namespace ResellerInvoiceSummary {
  export interface Raw {
    invoice_id: string;
    workspace_id: string | null;
    workspace_name: string;
    status: ResellerInvoiceStatus.Raw;
    amount_cents: number;
    currency: string;
    created_unix: number;
    paid_unix?: number | null;
    pay_url?: string | null;
    pdf_url?: string | null;
  }
}
