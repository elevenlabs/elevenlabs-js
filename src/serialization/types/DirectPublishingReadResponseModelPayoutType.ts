import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { directPublishingReadResponseModelPayoutType } from '../../api/types/DirectPublishingReadResponseModelPayoutType';

export const DirectPublishingReadResponseModelPayoutType: core.serialization.Schema<
  DirectPublishingReadResponseModelPayoutType.Raw,
  ElevenLabs.DirectPublishingReadResponseModelPayoutType
> = directPublishingReadResponseModelPayoutType;

export declare namespace DirectPublishingReadResponseModelPayoutType {
  export type Raw = 'none' | 'engagement_based' | 'fixed_payout';
}
