import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  assignResellerTierRequestRequest,
  assignResellerTierRequestResponse,
} from '../../../../../../api/resources/reception/resources/subscriptions/types/AssignResellerTierRequest';
import type { AssignResellerTierRequestBillingPeriod } from './AssignResellerTierRequestBillingPeriod';

export const AssignResellerTierRequest: core.serialization.Schema<
  AssignResellerTierRequest.Raw,
  ElevenLabs.reception.subscriptions.AssignResellerTierRequest
> = assignResellerTierRequestResponse;

export declare namespace AssignResellerTierRequest {
  export interface Raw {
    tier_id: string;
    billing_period?: AssignResellerTierRequestBillingPeriod.Raw | null;
    idempotency_key?: string | null;
  }
}
