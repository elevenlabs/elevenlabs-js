import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { promotionTarget } from '../../api/types/PromotionTarget';

export const PromotionTarget: core.serialization.Schema<
  PromotionTarget.Raw,
  ElevenLabs.PromotionTarget
> = promotionTarget;

export declare namespace PromotionTarget {
  export type Raw = 'service' | 'add_on';
}
