import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  bodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPostRequest,
  bodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPostResponse,
} from '../../../../../../../../api/resources/productions/resources/orders/resources/items/types/BodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPost';
import type { UpsertOrderItemRequest } from '../../../../../../../types/UpsertOrderItemRequest';

export const BodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPost: core.serialization.Schema<
  BodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPost.Raw,
  ElevenLabs.productions.orders.items.BodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPost
> = bodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPostResponse;

export declare namespace BodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPost {
  export interface Raw {
    request: UpsertOrderItemRequest.Raw;
  }
}
