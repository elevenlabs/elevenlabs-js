import * as core from '../../core';

export const InvoiceResponsePaymentIntentStatus = {
  Canceled: 'canceled',
  Processing: 'processing',
  RequiresAction: 'requires_action',
  RequiresCapture: 'requires_capture',
  RequiresConfirmation: 'requires_confirmation',
  RequiresPaymentMethod: 'requires_payment_method',
  Succeeded: 'succeeded',
} as const;

export type InvoiceResponsePaymentIntentStatus =
  (typeof InvoiceResponsePaymentIntentStatus)[keyof typeof InvoiceResponsePaymentIntentStatus];

export const invoiceResponsePaymentIntentStatus: core.serialization.Schema<
  any,
  InvoiceResponsePaymentIntentStatus
> = core.serialization.enum_([
  'canceled',
  'processing',
  'requires_action',
  'requires_capture',
  'requires_confirmation',
  'requires_payment_method',
  'succeeded',
]);
