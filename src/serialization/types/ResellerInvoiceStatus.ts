import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { resellerInvoiceStatus } from '../../api/types/ResellerInvoiceStatus';

export const ResellerInvoiceStatus: core.serialization.Schema<
  ResellerInvoiceStatus.Raw,
  ElevenLabs.ResellerInvoiceStatus
> = resellerInvoiceStatus;

export declare namespace ResellerInvoiceStatus {
  export type Raw = 'paid' | 'open' | 'void';
}
