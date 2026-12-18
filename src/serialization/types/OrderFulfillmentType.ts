import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { orderFulfillmentType } from '../../api/types/OrderFulfillmentType';

export const OrderFulfillmentType: core.serialization.Schema<
  OrderFulfillmentType.Raw,
  ElevenLabs.OrderFulfillmentType
> = orderFulfillmentType;

export declare namespace OrderFulfillmentType {
  export type Raw = 'pickup' | 'delivery' | 'digital';
}
