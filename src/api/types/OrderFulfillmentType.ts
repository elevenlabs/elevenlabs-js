import * as core from '../../core';

export const OrderFulfillmentType = {
  Pickup: 'pickup',
  Delivery: 'delivery',
  Digital: 'digital',
} as const;

export type OrderFulfillmentType = (typeof OrderFulfillmentType)[keyof typeof OrderFulfillmentType];

export const orderFulfillmentType: core.serialization.Schema<any, OrderFulfillmentType> =
  core.serialization.enum_(['pickup', 'delivery', 'digital']);
