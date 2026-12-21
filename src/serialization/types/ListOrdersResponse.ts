import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  listOrdersResponseRequest,
  listOrdersResponseResponse,
} from '../../api/types/ListOrdersResponse';
import type { OrderSummary } from './OrderSummary';

export const ListOrdersResponse: core.serialization.Schema<
  ListOrdersResponse.Raw,
  ElevenLabs.ListOrdersResponse
> = listOrdersResponseResponse;

export declare namespace ListOrdersResponse {
  export interface Raw {
    orders: OrderSummary.Raw[];
  }
}
