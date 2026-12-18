import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { pricingMode } from '../../api/types/PricingMode';

export const PricingMode: core.serialization.Schema<PricingMode.Raw, ElevenLabs.PricingMode> =
  pricingMode;

export declare namespace PricingMode {
  export type Raw = 'fixed' | 'quote';
}
