import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { assignResellerTierRequestBillingPeriod } from '../../../../../../api/resources/reception/resources/subscriptions/types/AssignResellerTierRequestBillingPeriod';

export const AssignResellerTierRequestBillingPeriod: core.serialization.Schema<
  AssignResellerTierRequestBillingPeriod.Raw,
  ElevenLabs.reception.subscriptions.AssignResellerTierRequestBillingPeriod
> = assignResellerTierRequestBillingPeriod;

export declare namespace AssignResellerTierRequestBillingPeriod {
  export type Raw = 'monthly_period' | 'annual_period';
}
