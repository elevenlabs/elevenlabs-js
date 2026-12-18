import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { invoiceResponsePaymentIntentStatussesItem } from '../../api/types/InvoiceResponsePaymentIntentStatussesItem';
import type { InvoiceResponsePaymentIntentStatussesItem } from './InvoiceResponsePaymentIntentStatussesItem';

export const InvoiceResponsePaymentIntentStatusses: core.serialization.Schema<
  InvoiceResponsePaymentIntentStatusses.Raw,
  ElevenLabs.InvoiceResponsePaymentIntentStatusses
> = core.serialization.list(
  core.serialization.lazy(() => invoiceResponsePaymentIntentStatussesItem),
);

export declare namespace InvoiceResponsePaymentIntentStatusses {
  export type Raw = InvoiceResponsePaymentIntentStatussesItem.Raw[];
}
