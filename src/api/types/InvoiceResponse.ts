import * as core from '../../core';
import { DiscountResponseModel, discountResponseModel } from './DiscountResponseModel';
import {
  InvoiceResponsePaymentIntentStatus,
  invoiceResponsePaymentIntentStatus,
} from './InvoiceResponsePaymentIntentStatus';
import {
  InvoiceResponsePaymentIntentStatussesItem,
  invoiceResponsePaymentIntentStatussesItem,
} from './InvoiceResponsePaymentIntentStatussesItem';

export interface InvoiceResponse {
  /** The amount due in cents. */
  amountDueCents: number;
  /** The subtotal amount in cents before tax (exclusive of tax and discounts). */
  subtotalCents?: number;
  /** The tax amount in cents. */
  taxCents?: number;
  /** Deprecated. Use [discounts] instead. The discount applied to the invoice. E.g. [20.0f] for 20% off. */
  discountPercentOff?: number;
  /** Deprecated. Use [discounts] instead. The discount applied to the invoice. E.g. [20.0f] for 20 cents off. */
  discountAmountOff?: number;
  /** The discounts applied to the invoice. */
  discounts: DiscountResponseModel[];
  /** The Unix timestamp of the next payment attempt. -1 when there is no next payment attempt. */
  nextPaymentAttemptUnix: number;
  /** Deprecated. Use [payment_intent_statusses] instead. The status of this invoice's first payment intent. None when there is no payment intent. */
  paymentIntentStatus?: InvoiceResponsePaymentIntentStatus;
  /** The statuses of this invoice's payment intents. Empty list when there are no payment intents. */
  paymentIntentStatusses: InvoiceResponsePaymentIntentStatussesItem[];
}
/**
 * zurg schema for the InvoiceResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const invoiceResponse: core.serialization.Schema<any, InvoiceResponse> =
  core.serialization.object({
    amountDueCents: core.serialization.property('amount_due_cents', core.serialization.number()),
    subtotalCents: core.serialization.property(
      'subtotal_cents',
      core.serialization.number().optional(),
    ),
    taxCents: core.serialization.property('tax_cents', core.serialization.number().optional()),
    discountPercentOff: core.serialization.property(
      'discount_percent_off',
      core.serialization.number().optional(),
    ),
    discountAmountOff: core.serialization.property(
      'discount_amount_off',
      core.serialization.number().optional(),
    ),
    discounts: core.serialization.list(core.serialization.lazy(() => discountResponseModel)),
    nextPaymentAttemptUnix: core.serialization.property(
      'next_payment_attempt_unix',
      core.serialization.number(),
    ),
    paymentIntentStatus: core.serialization.property(
      'payment_intent_status',
      core.serialization.lazy(() => invoiceResponsePaymentIntentStatus).optional(),
    ),
    paymentIntentStatusses: core.serialization.property(
      'payment_intent_statusses',
      core.serialization.list(
        core.serialization.lazy(() => invoiceResponsePaymentIntentStatussesItem),
      ),
    ),
  });
export const invoiceResponseResponse = invoiceResponse;
export const invoiceResponseRequest = invoiceResponse;
