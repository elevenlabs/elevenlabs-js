import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createOrderResponseRequest,
  createOrderResponseResponse,
} from '../../api/types/CreateOrderResponse';
import type { OrderId } from '../../api/types/OrderId';

export const CreateOrderResponse: core.serialization.Schema<
  CreateOrderResponse.Raw,
  ElevenLabs.CreateOrderResponse
> = createOrderResponseResponse;

export declare namespace CreateOrderResponse {
  export interface Raw {
    order_id: OrderId;
    sandbox?: boolean | null;
  }
}
