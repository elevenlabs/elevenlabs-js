import * as core from '../../../../../../core';
import { UpdateOrderRequest, updateOrderRequest } from '../../../../../types/UpdateOrderRequest';

export interface BodyUpdateOrderV1ProductionsOrdersOrderIdPatch {
  request: UpdateOrderRequest;
}
/**
 * zurg schema for the BodyUpdateOrderV1ProductionsOrdersOrderIdPatch model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyUpdateOrderV1ProductionsOrdersOrderIdPatch: core.serialization.Schema<
  any,
  BodyUpdateOrderV1ProductionsOrdersOrderIdPatch
> = core.serialization.object({
  request: core.serialization.lazy(() => updateOrderRequest),
});
export const bodyUpdateOrderV1ProductionsOrdersOrderIdPatchResponse =
  bodyUpdateOrderV1ProductionsOrdersOrderIdPatch;
export const bodyUpdateOrderV1ProductionsOrdersOrderIdPatchRequest =
  bodyUpdateOrderV1ProductionsOrdersOrderIdPatch;
