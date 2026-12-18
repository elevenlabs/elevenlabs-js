import * as core from '../../../../../../../../core';
import {
  UpsertOrderItemRequest,
  upsertOrderItemRequest,
} from '../../../../../../../types/UpsertOrderItemRequest';

export interface BodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPost {
  request: UpsertOrderItemRequest;
}
/**
 * zurg schema for the BodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPost: core.serialization.Schema<
  any,
  BodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPost
> = core.serialization.object({
  request: core.serialization.lazy(() => upsertOrderItemRequest),
});
export const bodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPostResponse =
  bodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPost;
export const bodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPostRequest =
  bodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPost;
