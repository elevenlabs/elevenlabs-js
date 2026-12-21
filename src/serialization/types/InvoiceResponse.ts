import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { invoiceResponseRequest, invoiceResponseResponse } from '../../api/types/InvoiceResponse';
import type { DiscountResponseModel } from './DiscountResponseModel';
import type { InvoiceResponsePaymentIntentStatus } from './InvoiceResponsePaymentIntentStatus';
import type { InvoiceResponsePaymentIntentStatussesItem } from './InvoiceResponsePaymentIntentStatussesItem';

export const InvoiceResponse: core.serialization.Schema<
  InvoiceResponse.Raw,
  ElevenLabs.InvoiceResponse
> = invoiceResponseResponse;

export declare namespace InvoiceResponse {
  export interface Raw {
    amount_due_cents: number;
    subtotal_cents?: number | null;
    tax_cents?: number | null;
    discount_percent_off?: number | null;
    discount_amount_off?: number | null;
    discounts: DiscountResponseModel.Raw[];
    next_payment_attempt_unix: number;
    payment_intent_status: InvoiceResponsePaymentIntentStatus.Raw | null;
    payment_intent_statusses: InvoiceResponsePaymentIntentStatussesItem.Raw[];
  }
}
