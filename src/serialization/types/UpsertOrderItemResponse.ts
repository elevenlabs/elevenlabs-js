import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  upsertOrderItemResponseRequest,
  upsertOrderItemResponseResponse,
} from '../../api/types/UpsertOrderItemResponse';
import type { QuoteInfo } from './QuoteInfo';
import type { ItemId } from '../../api/types/ItemId';

export const UpsertOrderItemResponse: core.serialization.Schema<
  UpsertOrderItemResponse.Raw,
  ElevenLabs.UpsertOrderItemResponse
> = upsertOrderItemResponseResponse;

export declare namespace UpsertOrderItemResponse {
  export interface Raw {
    item_id: ItemId;
    quote?: QuoteInfo.Raw | null;
  }
}
