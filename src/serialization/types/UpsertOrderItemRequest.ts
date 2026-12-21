import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  upsertOrderItemRequestRequest,
  upsertOrderItemRequestResponse,
} from '../../api/types/UpsertOrderItemRequest';
import type { OrderItemRequestInput } from './OrderItemRequestInput';
import type { ItemId } from '../../api/types/ItemId';

export const UpsertOrderItemRequest: core.serialization.Schema<
  UpsertOrderItemRequest.Raw,
  ElevenLabs.UpsertOrderItemRequest
> = upsertOrderItemRequestResponse;

export declare namespace UpsertOrderItemRequest {
  export interface Raw {
    item: OrderItemRequestInput.Raw;
    item_id?: ItemId | null;
  }
}
