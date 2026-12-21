import * as core from '../../core';

export const ResellerInvoiceLineKind = {
  Plan: 'plan',
  Telephony: 'telephony',
  Overage: 'overage',
  Proration: 'proration',
  Adjustment: 'adjustment',
} as const;

export type ResellerInvoiceLineKind =
  (typeof ResellerInvoiceLineKind)[keyof typeof ResellerInvoiceLineKind];

export const resellerInvoiceLineKind: core.serialization.Schema<any, ResellerInvoiceLineKind> =
  core.serialization.enum_(['plan', 'telephony', 'overage', 'proration', 'adjustment']);
