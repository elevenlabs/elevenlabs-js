import * as core from '../../core';

export const InvoiceResponsePaymentIntentStatussesItem = {
  Canceled: 'canceled',
  Processing: 'processing',
  RequiresAction: 'requires_action',
  RequiresCapture: 'requires_capture',
  RequiresConfirmation: 'requires_confirmation',
  RequiresPaymentMethod: 'requires_payment_method',
  Succeeded: 'succeeded',
} as const;

export type InvoiceResponsePaymentIntentStatussesItem =
  (typeof InvoiceResponsePaymentIntentStatussesItem)[keyof typeof InvoiceResponsePaymentIntentStatussesItem];

export const invoiceResponsePaymentIntentStatussesItem: core.serialization.Schema<
  any,
  InvoiceResponsePaymentIntentStatussesItem
> = core.serialization.enum_([
  'canceled',
  'processing',
  'requires_action',
  'requires_capture',
  'requires_confirmation',
  'requires_payment_method',
  'succeeded',
]);
