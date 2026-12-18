import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionResellerWorkspaceBillingPeriodsRequest,
  receptionResellerWorkspaceBillingPeriodsResponse,
} from '../../api/types/ReceptionResellerWorkspaceBillingPeriods';
import type { ReceptionResellerBillingPeriod } from './ReceptionResellerBillingPeriod';

export const ReceptionResellerWorkspaceBillingPeriods: core.serialization.Schema<
  ReceptionResellerWorkspaceBillingPeriods.Raw,
  ElevenLabs.ReceptionResellerWorkspaceBillingPeriods
> = receptionResellerWorkspaceBillingPeriodsResponse;

export declare namespace ReceptionResellerWorkspaceBillingPeriods {
  export interface Raw {
    workspace_id: string;
    business_name: string;
    metadata?: Record<string, string> | null;
    periods: ReceptionResellerBillingPeriod.Raw[];
  }
}
