import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerInvoicesResponseRequest,
  resellerInvoicesResponseResponse,
} from '../../api/types/ResellerInvoicesResponse';
import type { ResellerInvoiceSummary } from './ResellerInvoiceSummary';

export const ResellerInvoicesResponse: core.serialization.Schema<
  ResellerInvoicesResponse.Raw,
  ElevenLabs.ResellerInvoicesResponse
> = resellerInvoicesResponseResponse;

export declare namespace ResellerInvoicesResponse {
  export interface Raw {
    invoices: ResellerInvoiceSummary.Raw[];
    next_cursor?: string | null;
    has_more?: boolean | null;
  }
}
