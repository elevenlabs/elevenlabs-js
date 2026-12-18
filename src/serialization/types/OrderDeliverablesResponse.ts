import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  orderDeliverablesResponseRequest,
  orderDeliverablesResponseResponse,
} from '../../api/types/OrderDeliverablesResponse';
import type { DeliverableInfo } from './DeliverableInfo';

export const OrderDeliverablesResponse: core.serialization.Schema<
  OrderDeliverablesResponse.Raw,
  ElevenLabs.OrderDeliverablesResponse
> = orderDeliverablesResponseResponse;

export declare namespace OrderDeliverablesResponse {
  export interface Raw {
    deliverables: DeliverableInfo.Raw[];
  }
}
