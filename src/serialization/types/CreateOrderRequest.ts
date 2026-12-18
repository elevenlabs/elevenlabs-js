import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createOrderRequestRequest,
  createOrderRequestResponse,
} from '../../api/types/CreateOrderRequest';

export const CreateOrderRequest: core.serialization.Schema<
  CreateOrderRequest.Raw,
  ElevenLabs.CreateOrderRequest
> = createOrderRequestResponse;

export declare namespace CreateOrderRequest {
  export interface Raw {
    sandbox?: boolean | null;
  }
}
