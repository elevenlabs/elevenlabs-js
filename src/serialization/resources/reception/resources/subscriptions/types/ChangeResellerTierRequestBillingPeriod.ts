import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { changeResellerTierRequestBillingPeriod } from '../../../../../../api/resources/reception/resources/subscriptions/types/ChangeResellerTierRequestBillingPeriod';

export const ChangeResellerTierRequestBillingPeriod: core.serialization.Schema<
  ChangeResellerTierRequestBillingPeriod.Raw,
  ElevenLabs.reception.subscriptions.ChangeResellerTierRequestBillingPeriod
> = changeResellerTierRequestBillingPeriod;

export declare namespace ChangeResellerTierRequestBillingPeriod {
  export type Raw = 'monthly_period' | 'annual_period';
}
