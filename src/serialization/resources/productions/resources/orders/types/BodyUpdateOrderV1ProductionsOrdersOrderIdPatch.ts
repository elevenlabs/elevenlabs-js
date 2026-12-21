import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyUpdateOrderV1ProductionsOrdersOrderIdPatchRequest,
  bodyUpdateOrderV1ProductionsOrdersOrderIdPatchResponse,
} from '../../../../../../api/resources/productions/resources/orders/types/BodyUpdateOrderV1ProductionsOrdersOrderIdPatch';
import type { UpdateOrderRequest } from '../../../../../types/UpdateOrderRequest';

export const BodyUpdateOrderV1ProductionsOrdersOrderIdPatch: core.serialization.Schema<
  BodyUpdateOrderV1ProductionsOrdersOrderIdPatch.Raw,
  ElevenLabs.productions.orders.BodyUpdateOrderV1ProductionsOrdersOrderIdPatch
> = bodyUpdateOrderV1ProductionsOrdersOrderIdPatchResponse;

export declare namespace BodyUpdateOrderV1ProductionsOrdersOrderIdPatch {
  export interface Raw {
    request: UpdateOrderRequest.Raw;
  }
}
