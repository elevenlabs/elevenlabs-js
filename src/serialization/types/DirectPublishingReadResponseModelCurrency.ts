import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { directPublishingReadResponseModelCurrency } from '../../api/types/DirectPublishingReadResponseModelCurrency';

export const DirectPublishingReadResponseModelCurrency: core.serialization.Schema<
  DirectPublishingReadResponseModelCurrency.Raw,
  ElevenLabs.DirectPublishingReadResponseModelCurrency
> = directPublishingReadResponseModelCurrency;

export declare namespace DirectPublishingReadResponseModelCurrency {
  export type Raw = 'usd';
}
