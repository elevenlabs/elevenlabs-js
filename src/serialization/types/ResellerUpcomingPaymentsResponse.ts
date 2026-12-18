import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerUpcomingPaymentsResponseRequest,
  resellerUpcomingPaymentsResponseResponse,
} from '../../api/types/ResellerUpcomingPaymentsResponse';
import type { ResellerUpcomingPayment } from './ResellerUpcomingPayment';

export const ResellerUpcomingPaymentsResponse: core.serialization.Schema<
  ResellerUpcomingPaymentsResponse.Raw,
  ElevenLabs.ResellerUpcomingPaymentsResponse
> = resellerUpcomingPaymentsResponseResponse;

export declare namespace ResellerUpcomingPaymentsResponse {
  export interface Raw {
    payments: ResellerUpcomingPayment.Raw[];
  }
}
