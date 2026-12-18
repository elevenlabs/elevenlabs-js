import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerUpcomingPaymentRequest,
  resellerUpcomingPaymentResponse,
} from '../../api/types/ResellerUpcomingPayment';
import type { ResellerWorkspaceSubscription } from './ResellerWorkspaceSubscription';

export const ResellerUpcomingPayment: core.serialization.Schema<
  ResellerUpcomingPayment.Raw,
  ElevenLabs.ResellerUpcomingPayment
> = resellerUpcomingPaymentResponse;

export declare namespace ResellerUpcomingPayment {
  export interface Raw {
    workspace_id: string;
    workspace_name: string;
    subscription: ResellerWorkspaceSubscription.Raw;
    plan_usd: number;
    overage_so_far_usd: number;
  }
}
