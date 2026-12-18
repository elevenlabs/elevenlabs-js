import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { resellerInvoiceLineKind } from '../../api/types/ResellerInvoiceLineKind';

export const ResellerInvoiceLineKind: core.serialization.Schema<
  ResellerInvoiceLineKind.Raw,
  ElevenLabs.ResellerInvoiceLineKind
> = resellerInvoiceLineKind;

export declare namespace ResellerInvoiceLineKind {
  export type Raw = 'plan' | 'telephony' | 'overage' | 'proration' | 'adjustment';
}
