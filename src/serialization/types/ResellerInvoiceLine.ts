import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerInvoiceLineRequest,
  resellerInvoiceLineResponse,
} from '../../api/types/ResellerInvoiceLine';
import type { ResellerInvoiceLineKind } from './ResellerInvoiceLineKind';

export const ResellerInvoiceLine: core.serialization.Schema<
  ResellerInvoiceLine.Raw,
  ElevenLabs.ResellerInvoiceLine
> = resellerInvoiceLineResponse;

export declare namespace ResellerInvoiceLine {
  export interface Raw {
    kind: ResellerInvoiceLineKind.Raw;
    description: string;
    quantity?: number | null;
    amount_cents: number;
    period_start_unix: number;
    period_end_unix: number;
  }
}
