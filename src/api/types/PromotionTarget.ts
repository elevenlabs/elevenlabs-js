import * as core from '../../core';

export const PromotionTarget = {
  Service: 'service',
  AddOn: 'add_on',
} as const;

export type PromotionTarget = (typeof PromotionTarget)[keyof typeof PromotionTarget];

export const promotionTarget: core.serialization.Schema<any, PromotionTarget> =
  core.serialization.enum_(['service', 'add_on']);
