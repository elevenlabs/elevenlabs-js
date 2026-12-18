import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionResellerBillingPeriodRequest,
  receptionResellerBillingPeriodResponse,
} from '../../api/types/ReceptionResellerBillingPeriod';
import type { BillingPeriod } from './BillingPeriod';
import type { ReceptionGrantReason } from './ReceptionGrantReason';
import type { ResellerPeriodCounters } from './ResellerPeriodCounters';
import type { ResellerPeriodTier } from './ResellerPeriodTier';

export const ReceptionResellerBillingPeriod: core.serialization.Schema<
  ReceptionResellerBillingPeriod.Raw,
  ElevenLabs.ReceptionResellerBillingPeriod
> = receptionResellerBillingPeriodResponse;

export declare namespace ReceptionResellerBillingPeriod {
  export interface Raw {
    billing_cycle_id: string;
    billing_period: BillingPeriod.Raw | null;
    start_unix: number;
    end_unix: number;
    closed_by: ReceptionGrantReason.Raw;
    tier: ResellerPeriodTier.Raw;
    counters: ResellerPeriodCounters.Raw;
  }
}
