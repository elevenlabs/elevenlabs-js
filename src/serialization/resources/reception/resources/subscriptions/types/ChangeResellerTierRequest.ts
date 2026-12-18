import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  changeResellerTierRequestRequest,
  changeResellerTierRequestResponse,
} from '../../../../../../api/resources/reception/resources/subscriptions/types/ChangeResellerTierRequest';
import type { ChangeResellerTierRequestBillingPeriod } from './ChangeResellerTierRequestBillingPeriod';

export const ChangeResellerTierRequest: core.serialization.Schema<
  ChangeResellerTierRequest.Raw,
  ElevenLabs.reception.subscriptions.ChangeResellerTierRequest
> = changeResellerTierRequestResponse;

export declare namespace ChangeResellerTierRequest {
  export interface Raw {
    tier_id: string;
    billing_period?: ChangeResellerTierRequestBillingPeriod.Raw | null;
    idempotency_key?: string | null;
  }
}
