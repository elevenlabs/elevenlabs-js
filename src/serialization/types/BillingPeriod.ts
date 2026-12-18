import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { billingPeriod } from '../../api/types/BillingPeriod';

export const BillingPeriod: core.serialization.Schema<BillingPeriod.Raw, ElevenLabs.BillingPeriod> =
  billingPeriod;

export declare namespace BillingPeriod {
  export type Raw = 'monthly_period' | '3_month_period' | '6_month_period' | 'annual_period';
}
