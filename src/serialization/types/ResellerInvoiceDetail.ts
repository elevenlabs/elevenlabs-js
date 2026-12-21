import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerInvoiceDetailRequest,
  resellerInvoiceDetailResponse,
} from '../../api/types/ResellerInvoiceDetail';
import type { ResellerInvoiceLine } from './ResellerInvoiceLine';
import type { ResellerInvoiceStatus } from './ResellerInvoiceStatus';

export const ResellerInvoiceDetail: core.serialization.Schema<
  ResellerInvoiceDetail.Raw,
  ElevenLabs.ResellerInvoiceDetail
> = resellerInvoiceDetailResponse;

export declare namespace ResellerInvoiceDetail {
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
    lines: ResellerInvoiceLine.Raw[];
  }
}
