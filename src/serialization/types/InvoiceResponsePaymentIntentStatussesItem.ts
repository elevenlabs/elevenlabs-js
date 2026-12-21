import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { invoiceResponsePaymentIntentStatussesItem } from '../../api/types/InvoiceResponsePaymentIntentStatussesItem';

export const InvoiceResponsePaymentIntentStatussesItem: core.serialization.Schema<
  InvoiceResponsePaymentIntentStatussesItem.Raw,
  ElevenLabs.InvoiceResponsePaymentIntentStatussesItem
> = invoiceResponsePaymentIntentStatussesItem;

export declare namespace InvoiceResponsePaymentIntentStatussesItem {
  export type Raw =
    | 'canceled'
    | 'processing'
    | 'requires_action'
    | 'requires_capture'
    | 'requires_confirmation'
    | 'requires_payment_method'
    | 'succeeded';
}
