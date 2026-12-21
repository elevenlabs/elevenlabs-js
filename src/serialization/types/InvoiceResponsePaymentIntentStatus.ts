import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { invoiceResponsePaymentIntentStatus } from '../../api/types/InvoiceResponsePaymentIntentStatus';

export const InvoiceResponsePaymentIntentStatus: core.serialization.Schema<
  InvoiceResponsePaymentIntentStatus.Raw,
  ElevenLabs.InvoiceResponsePaymentIntentStatus
> = invoiceResponsePaymentIntentStatus;

export declare namespace InvoiceResponsePaymentIntentStatus {
  export type Raw =
    | 'canceled'
    | 'processing'
    | 'requires_action'
    | 'requires_capture'
    | 'requires_confirmation'
    | 'requires_payment_method'
    | 'succeeded';
}
