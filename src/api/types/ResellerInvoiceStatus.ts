import * as core from '../../core';

export const ResellerInvoiceStatus = {
  Paid: 'paid',
  Open: 'open',
  Void: 'void',
} as const;

export type ResellerInvoiceStatus =
  (typeof ResellerInvoiceStatus)[keyof typeof ResellerInvoiceStatus];

export const resellerInvoiceStatus: core.serialization.Schema<any, ResellerInvoiceStatus> =
  core.serialization.enum_(['paid', 'open', 'void']);
