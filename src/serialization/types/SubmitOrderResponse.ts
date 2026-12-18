import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  submitOrderResponseRequest,
  submitOrderResponseResponse,
} from '../../api/types/SubmitOrderResponse';
import type { OrderState } from './OrderState';
import type { OrderId } from '../../api/types/OrderId';

export const SubmitOrderResponse: core.serialization.Schema<
  SubmitOrderResponse.Raw,
  ElevenLabs.SubmitOrderResponse
> = submitOrderResponseResponse;

export declare namespace SubmitOrderResponse {
  export interface Raw {
    order_id: OrderId;
    state: OrderState.Raw;
    submitted_at: string;
  }
}
