import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateOrderRequestRequest,
  updateOrderRequestResponse,
} from '../../api/types/UpdateOrderRequest';

export const UpdateOrderRequest: core.serialization.Schema<
  UpdateOrderRequest.Raw,
  ElevenLabs.UpdateOrderRequest
> = updateOrderRequestResponse;

export declare namespace UpdateOrderRequest {
  export interface Raw {
    name: string;
  }
}
