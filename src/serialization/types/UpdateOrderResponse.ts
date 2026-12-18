import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateOrderResponseRequest,
  updateOrderResponseResponse,
} from '../../api/types/UpdateOrderResponse';

export const UpdateOrderResponse: core.serialization.Schema<
  UpdateOrderResponse.Raw,
  ElevenLabs.UpdateOrderResponse
> = updateOrderResponseResponse;

export declare namespace UpdateOrderResponse {
  export interface Raw {
    name: string;
  }
}
